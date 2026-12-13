import assert from 'node:assert/strict'
import {readdir,readFile,stat} from 'node:fs/promises'
import {join,dirname,normalize} from 'node:path'
import {execFileSync} from 'node:child_process'
import {Script} from 'node:vm'
const files=(await readdir('dist',{recursive:true})).filter(x=>x.endsWith('.html'))
const historical = execFileSync('git',['-c','core.quotePath=false','ls-tree','--full-tree','-r','--name-only','56fea56'],{encoding:'utf8'}).trim().split('\n').filter(p=>p.endsWith('/index.html')||p==='index.html')
for(const file of historical)assert(files.includes(file), 'Lost original URL '+file)
for(const base of ['dist','offline']){
 let pages=0,redirects=0,links=0,images=0,scripts=0
 const titles=new Set()
 for (const file of files){
  const html=await readFile(join(base,file),'utf8')
  assert.match(html,/name="robots" content="noindex, nofollow/)
  assert(!/placeholder|localhost|\/Users\/|\.env\b|(?:\+?86)?1[3456789]\d{9}(?!\d)|@outlook\.com/i.test(html),file)
  if(html.includes('http-equiv="refresh"')) {
    redirects++
    assert.equal(html.match(/content="0;url=([^"]+)"/)[1],html.match(/<a href="([^"]+)"/)[1])
  } else {
    pages++
    const zh=file.startsWith('zh/')
    const alt=zh?file.slice(3):'zh/'+file
    assert(files.includes(alt))
    assert(html.includes('<html lang="'+(zh?'zh-Hans':'en')+'">'))
    if (/^(zh\/)?(about\/)?index\.html$/.test(file)) {
      const campus = html.match(/<img\b[^>]*src="[^"]*art\/campus\.webp"[^>]*>/)?.[0]
      assert(campus && /alt="[^"]+"/.test(campus), 'Missing campus photo or description on '+file)
      assert(html.includes('property="og:image" content="https://liu-jincheng.github.io/art/campus.webp"'),file)
    }
    assert.equal(html.match(/<h1[ >]/g)?.length,1,file)
    assert(html.includes('id="content"') && html.includes('rel="canonical"') && html.includes('name="description"'))
    const title=html.match(/<title>(.*?)<\/title>/)[1]
    assert(!titles.has(title),title)
    titles.add(title)
    assert(html.includes('<link rel="canonical" href="https://liu-jincheng.github.io/'+file.slice(0,-10)+'">'))
    for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      new Script(body,{filename:file});scripts++
    }
    for(const [img] of html.matchAll(/<img\b[^>]*>/g)){
      assert(img.includes('alt="'),file)
      images++
    }
  }
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if (/^(https:|mailto:)/.test(url))continue
    if(url.startsWith('#')){assert(html.includes('id="'+url.slice(1)+'"'),file);continue}
    if(base==='offline')assert(!url.startsWith('/'),file)
    const path=normalize(url.startsWith('/')?url.slice(1):join(dirname(file),url))
    assert(!path.startsWith('..'),file)
    const to=join(base,path,url.endsWith('/')?'index.html':'')
    assert((await stat(to)).isFile(),file+' => '+to)
    links++
  }
 }
 assert.equal(pages%2,0)
 assert((await readFile(join(base,'zh/index.html'),'utf8')).includes('国家级大创项目优秀结题'))
 console.log({base,pages,redirects,links,images,scripts,legacy:historical.length})
}
const preview=await readFile('offline/compare.html','utf8')
new Script(preview.match(/<script>([\s\S]*?)<\/script>/)[1])
const options=preview.split('id="path">')[1].split('</select>')[0]
let targets=0
for(const [,path] of options.matchAll(/<option value="([^"]*)"/g)){
 for(const lang of ['','zh/']){
  assert((await stat('offline/'+lang+path+'index.html')).isFile())
  targets++
 }
}
console.log('Comparison preview targets:',targets)
