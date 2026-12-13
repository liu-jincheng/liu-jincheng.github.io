// Generate a local-only browser test runner. Never inject tests into dist/ or offline/.
import { cp, mkdir, readFile, readdir, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'

const root = '.astro/browser-review'
await rm(root, { recursive: true, force: true })
await mkdir(root, { recursive: true })
await cp('offline', root, {recursive: true})
const pages = []
for (const file of await readdir(root, {recursive:true})) {
  if (!file.endsWith('index.html')) continue
  const src = await readFile(join(root,file),'utf8')
  if (src.includes('http-equiv="refresh"')) continue
  pages.push(file)
  await writeFile(join(root,file),src.replace('</body>', '<script>('+probe.toString()+')()</script></body>'))
}
if (!pages.length) throw Error('Run npm run offline first')

// Run within each frame so the report works with browsers that isolate file origins.
async function probe() {
  const q = s => document.querySelector(s)
  const all = s => Array.from(document.querySelectorAll(s))
  const failures = []
  const check = (ok, detail) => { if (!ok) failures.push(detail) }
  try {
    await document.fonts.ready
    await Promise.all(all('img[src]').map(async img => {
      img.loading = 'eager'
      try {await img.decode()} catch {failures.push(img.getAttribute('src'))}
    }))
    const mobile = innerWidth <= 900
    const menu = q('.menu'), nav = q('#nav')
    check((nav.offsetWidth > 0) === !mobile, 'navigation')
    // Safari may deny focus in background frames. Test focus separately via keyboard.
    if (mobile) {
      menu.click()
      check(nav.offsetWidth && menu.getAttribute('aria-expanded') === 'true', 'open menu')
      document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))
      check(!nav.offsetWidth && menu.getAttribute('aria-expanded') === 'false', 'close menu')
    }
    for (const summary of all('summary')) {
      summary.click()
      check(summary.parentElement.open, 'disclosure')
    }
    if (q('dialog')) {
      const photos = all('.photo img')
      q('.photo').click()
      const dlg = q('dialog')
      check(dlg.open, 'dialog')
      for (const photo of photos) {
        check(q('dialog img').src === photo.src, 'photo order')
        q('[data-step="1"]').click()
      }
      dlg.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}))
      check(q('dialog img').src === photos.at(-1).src, 'previous photo')
      dlg.close()
    }
    check(document.documentElement.scrollWidth <= innerWidth, 'width '+document.documentElement.scrollWidth)
    for (const el of all('h1,h2,h3,.eyebrow,.row,.meta,.actions,header,footer,.card p,.lead')) {
      if (el.scrollWidth > el.clientWidth + 2) failures.push(el.tagName+' '+el.textContent.trim().slice(0,22))
    }
  } catch (e) { failures.push(e.message) }
  parent.postMessage({width:innerWidth, failures}, '*')
}

function run(files) {
  const widths = [320,390,768,1024,1440]
  const queue = widths.flatMap(width => files.map(file => ({file,width})))
  const count = queue.length, pending = new Map()
  let done = 0, errors = 0
  function next() {
    if (!queue.length) return
    const job = queue.shift()
    const frame = document.createElement('iframe')
    frame.width = job.width
    frame.height = 844
    frame.src = job.file
    document.body.append(frame)
    pending.set(frame.contentWindow, {frame, job, timer:setTimeout(()=>finish(frame.contentWindow,['timeout']),15000)})
  }
  function finish(source, failures) {
    const {frame, job, timer} = pending.get(source)
    clearTimeout(timer)
    pending.delete(source)
    frame.remove()
    if (failures.length) {
      errors++
      const line = document.createElement('li')
      line.textContent = job.width+' '+job.file+' '+failures.join(', ')
      document.querySelector('ul').append(line)
    }
    document.querySelector('h1').textContent = ++done+' / '+count+' checked · '+errors+' failed'
    next()
  }
  window.addEventListener('message', e => {
    if (!pending.has(e.source)) return
    const {job} = pending.get(e.source)
    finish(e.source, e.data.width === job.width ? e.data.failures : ['incorrect viewport'])
  })
  for(let n=0; n<4; n++) next()
}
await writeFile(join(root,'check.html'),`<!doctype html><html lang="en"><meta charset="utf-8">
<title>Portfolio layout checks</title>
<style>body{margin:4%;font:16px/1.6 system-ui}iframe{position:fixed;left:110%;top:0;border:none}</style>
<h1>Checking…</h1><p>${pages.length} pages · 320 / 390 / 768 / 1024 / 1440 px</p>
<ul></ul><script>(${run.toString()})(${JSON.stringify(pages)})</script></html>`)
console.log('Open '+root+'/check.html in a browser.')
