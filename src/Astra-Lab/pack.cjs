const path=require('path'),fs=require('fs')
const fitted=process.argv.includes('--fitted')
const base='http://127.0.0.1:'+(Number(process.env.PORT)||54797)+'/lab/pack'
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const {chromium}=require(deps+'/playwright')
const script=require(deps+'/esbuild').buildSync({entryPoints:[__dirname+'/export.js'],bundle:true,nodePaths:[deps],write:false,target:'es2020'})
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage()
  await p.route('**/lab/pack',route=>route.fulfill({body:'<html></html>',contentType:'text/html'}))
  await p.goto(base)
  p.on('console',c=>console.log(c.type(),c.text().slice(0,180)))
  await p.addScriptTag({content:script.outputFiles[0].text})
  const bytes=Buffer.from(await p.evaluate(flag=>window.exportAthlete(flag),fitted),'base64')
  const header=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
  console.log(bytes.length,header.meshes.length,header.skins[0].joints.length, header.materials.length, header.images.length)
  const out=path.resolve(__dirname,'../Astra-Court/site/lab',fitted?'fitted/white-9.glb':'white-9.glb')
  fs.writeFileSync(out,bytes)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
