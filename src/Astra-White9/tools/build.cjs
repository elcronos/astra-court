const fs=require('node:fs')
const path=require('node:path')
const esbuild=require('esbuild')
const {chromium}=require('playwright')
process.chdir(path.resolve(__dirname,'..'))
const read=f=>fs.readFileSync(f,'utf8')
const b64=f=>fs.readFileSync(f).toString('base64')
const bundle=(...files)=>esbuild.buildSync({stdin:{contents:files.map(read).join('\n'),resolveDir:process.cwd()},nodePaths:[path.resolve(require.resolve('three'),'../../..')],write:false,bundle:true,minify:true,target:'es2020'}).outputFiles[0].text
async function main(){
  if(!process.argv.includes('--viewer-only')){
    const browser=await chromium.launch({channel:'chrome',headless:true})
    try{
      const p=await browser.newPage()
      await p.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><body></body></html>')
      await p.addScriptTag({content:bundle('garment.js','tools/paint.js','tools/export.js')})
      const files=await p.evaluate(()=>window.pack())
      for(const [file,str] of Object.entries(files)){
        fs.writeFileSync(file,Buffer.from(str,'base64'));console.log(file,fs.statSync(file).size)
      }
    }finally{await browser.close()}
  }
  if(process.argv.includes('--model-only'))return
  const html=read('tools/index.html').replace(/\{\{(.*?)\}\}/g,(_,key)=>{
    if(key==='viewer')return bundle('tools/viewer.js').replace(/<\/script/gi,'<\\/script')
    if(key==='credit')return read(path.resolve(require.resolve('three'),'../../LICENSE'))
    return b64(key)
  })
  fs.writeFileSync('White-9.html',html)
  console.log('White-9.html',fs.statSync('White-9.html').size)
}
main().catch(e=>{console.error(e);process.exitCode=1})
