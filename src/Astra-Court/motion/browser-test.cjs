const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const {chromium,webkit}=require(deps+'/playwright')
const esbuild=require(deps+'/esbuild')
const unpacker=fs.readFileSync(path.join(__dirname,'unpack.js'),'utf8')
const reader=fs.readFileSync(path.join(__dirname,'reader.js'),'utf8')
const unpack=new Function(unpacker+';return unpackMotion')()
const code=esbuild.transformSync(unpacker+'\n'+reader+'\nwindow.motion=createMotion()',{format:'iife',target:'es2020',minify:true}).code
const getPacket=id=>fs.readFileSync(path.join(__dirname,'../site/motion',id+'.bin'))
const observed=[]
let failure=false
const server=http.createServer((req,res)=>{
 const url=req.url
 if(url==='/worker.js'){
  res.setHeader('Content-Type','application/javascript')
  res.end(fs.readFileSync(path.join(__dirname,'../site/worker.js')))
 }else if(url==='/app.js'){
  res.setHeader('Content-Type','application/javascript')
  res.end(code)
 }else if(/^\/motion\/\d+\.bin$/.test(url)){
  const id=Number(url.slice(8,-4));observed.push(id)
  if(failure&&id===41){failure=false;res.writeHead(503).end();return}
  const packet=getPacket(id)
  res.setHeader('Content-Type','application/octet-stream')
  res.setHeader('Cache-Control','no-store')
  if(id===69)res.setHeader('Content-Encoding','gzip')
  res.end(packet)
 }else res.end('<!doctype html><meta charset="utf-8"><script src="app.js"></script>')
})
const sha=data=>crypto.createHash('sha256').update(data).digest('hex')
async function run(browser,fallback){
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
 const errors=[],workers=[]
 observed.length=0
 p.on('worker',w=>workers.push(w.url()))
 p.on('pageerror',e=>errors.push(e.message))
 if(fallback)await p.addInitScript(()=>{window.Worker=undefined})
 await p.goto('http://127.0.0.1:'+server.address().port+'/')
 const values=await p.evaluate(async()=>{
   const {load,warm,get}=window.motion
   warm(170)
   const [a,b,c]=await Promise.all([load(170),load(177),load(179)])
   const digest=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',x))).map(v=>v.toString(16).padStart(2,'0')).join('')
   return [a===get(170),b===get(177),c===get(179),await digest(a),await digest(c)]
 })
 const frames=await unpack(getPacket(17))
 assert.deepEqual(values,[true,true,true,sha(frames[0]),sha(frames[9])])
 await p.waitForFunction(()=>window.motion.get(180)&&window.motion.get(199))
 assert.deepEqual(observed.slice().sort(),[17,18,19])
 const output=await p.evaluate(async()=>{
   const {get,load,warm}=window.motion
   warm(180)
   await load(180)
   warm(190)
   warm(220)
   const a=await load(225)
   const evicted=get(170)===undefined
   warm(699)
   const b=await load(699)
   return [a.length,evicted,b.length]
 })
 assert.equal(output[0],(await unpack(getPacket(22)))[5].length)
 assert.equal(output[1],true)
 assert.equal(output[2],(await unpack(getPacket(69)))[9].length)
 assert(observed.every(x=>x<=69))
 failure=true
 const retried=await p.evaluate(async()=>{
   const {load}=window.motion
   try{await load(416);return false}catch{}
   return (await load(416)).length>0
 })
 assert(retried)
 assert.equal(workers.length,fallback?0:1)
 assert.deepEqual(errors,[])
 console.log(browser.browserType().name(),fallback?'fallback':'worker',observed.join(' '),'OK')
 await p.close()
}
;(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
  for(const engine of [chromium,webkit]){
   const b=await engine.launch({headless:true,...(engine===chromium?{channel:'chrome'}:{})})
   try{await run(b,false);await run(b,true)}finally{await b.close()}
  }
 }finally{server.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
