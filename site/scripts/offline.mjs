// Keep production URLs canonical. Only the separate offline copy uses file-relative links.
import {readdir, readFile, writeFile, mkdir, cp, rm} from 'node:fs/promises'
import {join, relative, dirname} from 'node:path'
const output = 'offline'
// Build outputs may include pages removed from the public selection on later runs.
await rm(output,{force:true,recursive:true})
await mkdir(output,{recursive:true})
await cp('dist',output,{recursive:true})
for (const file of await readdir('dist',{recursive:true})){
  if(!file.endsWith('.html')) continue
  const html = await readFile(join('dist',file),'utf8')
  const updated=html.replace(/((?:src|href)="|0;url=)\/(?!\/)([^"]*)"/g,(_,prefix,part)=>{
    const [name,hash]=part.split('#')
    const destination=(!name || name.endsWith('/'))?name+'index.html':name
    return prefix+relative(dirname(file),destination)+(hash?'#'+hash:'')+'"'
  })
  await writeFile(join(output,file),updated)
}
await cp('scripts/compare.html',join(output,'compare.html'))
