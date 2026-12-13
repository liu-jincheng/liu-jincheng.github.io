// Optional non-visual checks. No networking, layout engine or native dialog implementation.
const fs=require('node:fs'), assert=require('node:assert/strict')
const {JSDOM}=require('jsdom')
const axe=require('axe-core')
;(async()=>{
let count=0
let issues={}
for(const file of fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))){
 let src=fs.readFileSync('dist/'+file,'utf8')
 if(src.includes('http-equiv="refresh"'))continue
 const dom = new JSDOM(src,{url:'https://liu-jincheng.github.io/'+file,runScripts:'outside-only'})
 const w=dom.window, d=w.document, q=s=>d.querySelector(s)
 w.matchMedia=()=>({addEventListener(){}})
 for(const s of d.scripts)w.eval(s.textContent)
 assert.equal(q('.menu').hidden,false);q('.menu').click()
 assert.equal(q('.menu').getAttribute('aria-expanded'),'true');assert(q('#nav.open'));assert.equal(d.activeElement,q('nav a'))
 d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}))
 assert.equal(q('.menu').getAttribute('aria-expanded'),'false');assert.equal(d.activeElement,q('.menu'))
 q('.menu').click();q('main').click();assert(!q('#nav.open'))
 if(q('#print')) {let printed=false;w.print=()=>printed=true;q('#print').click();assert(printed)}
 if(q('dialog')){
    q('dialog').showModal=()=>q('dialog').setAttribute('open','')
    q('.photo').click();assert(q('dialog[open]'))
    const alts=Array.from(d.querySelectorAll('.photo img'),i=>i.alt)
    for(let i=1;i<=alts.length;i++) {q('[data-step="1"]').click();assert.equal(q('dialog img').alt,alts[i%alts.length])}
    q('dialog').dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft'}))
    assert.equal(q('dialog img').alt,alts.at(-1))
 }
 if(q('.trace')){for(const el of d.querySelectorAll('summary')){el.click();assert(el.parentElement.open)}}
 w.eval(axe.source)
 const result=await w.axe.run(d,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},rules:{'color-contrast':{enabled:false}}})
 for(const issue of result.violations)(issues[issue.id]??=[]).push([file,issue.nodes[0].target])
 dom.window.close();count++
}
console.log('DOM tests:',count,'pages. Axe issues:',JSON.stringify(issues).slice(0,1100))
assert.deepEqual(issues,{})
})()
