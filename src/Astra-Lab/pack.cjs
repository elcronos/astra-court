const path=require('path'),fs=require('fs')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const {chromium}=require(deps+'/playwright')
const script=require(deps+'/esbuild').buildSync({entryPoints:[__dirname+'/export.js'],bundle:true,nodePaths:[deps],write:false,target:'es2020'})
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage()
  await p.route('**/lab/pack',route=>route.fulfill({body:'<html></html>',contentType:'text/html'}))
  await p.goto('http://127.0.0.1:54797/lab/pack')
  p.on('console',c=>console.log(c.type(),c.text().slice(0,180)))
  await p.addScriptTag({content:script.outputFiles[0].text})
  const bytes=Buffer.from(await p.evaluate(()=>window.exportAthlete()),'base64')
  const header=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
  console.log(bytes.length,header.meshes.length,header.skins[0].joints.length, header.materials.length, header.images.length)
  fs.writeFileSync(__dirname+'/../Astra-Court/site/lab/white-9.glb',bytes)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
