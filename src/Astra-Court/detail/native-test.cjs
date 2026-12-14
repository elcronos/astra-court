'use strict'

// Run the shared browser decoder and stream with an in-memory network. Decode
// real WebPs via sharp, and count browser texture lifetimes across seeks.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const zlib=require('node:zlib')
const sharp=require('sharp')
const root=path.resolve(__dirname,'../../..')
const read=name=>fs.readFileSync(path.join(root,name))
const header=bytes=>zlib.gunzipSync(bytes.subarray(4,4+bytes.readUInt32LE()))
const image=bytes=>bytes.subarray(4+bytes.readUInt32LE())
const records=new Map()

async function validatePackets(){
 for(const n of [367,667]){
  const file=n+'.bin'
  const native=read('lab/detail-hq/'+file),normal=read('detail/'+file)
  assert(header(native).equals(header(normal)),'Camera or visibility mismatch at '+n)
  for(const [packet,width,height] of [[native,2400,3072],[normal,1800,2304]]){
   const {info}=await sharp(image(packet)).raw().toBuffer({resolveWithObject:true})
   assert.deepEqual([info.width,info.height,info.channels],[width,height,4])
  }
  records.set('detail/'+file,normal)
  records.set('lab/detail-hq/'+file,native)
 }
}

function harness(respond=url=>new Response(records.get(url)),onDecode=()=>{}){
 const requests=[],textures=[]
 let redraws=0
 const T={Texture:class{
   constructor(image){this.image=image;this.disposed=0;textures.push(this)}
   dispose(){this.disposed++}
 },LinearFilter:1006}
 const models=Array.from({length:10},()=>({
  material:{uniforms:{usePhoto:{},surface:{},frames:{},projections:{value:new Float32Array(108)}}},
  geometry:{attributes:{witnesses:{array:new Uint16Array(30000)}}}
 }))
 const source=fs.readFileSync(path.join(__dirname,'decode.js'),'utf8')+'\n'+
              fs.readFileSync(path.join(__dirname,'../stream.js'),'utf8')
 const create=new Function('createMotion','createImageBitmap','fetch',source+'\nreturn createStream')(
  ()=>({get:n=>n===500?null:new Uint8Array(1)}),
  async blob=>{
   const {width,height}=await sharp(Buffer.from(await blob.arrayBuffer())).metadata()
   await onDecode()
   return {width,height,closed:0,close(){this.closed++}}
  },
  (url,{signal})=>{
   requests.push(url)
   assert(records.has(url),'Unexpected request '+url)
   return respond(url,signal)
  })
 return {start:native=>create(T,models,()=>{},[],()=>redraws++,native),requests,textures,
  get redraws(){return redraws},
  check(active){
   for(const [i,m] of models.entries()){
    const u=m.material.uniforms
    assert.equal(u.usePhoto.value,active?1:0)
    assert.equal(u.frames.value,active)
    if(active)assert.equal(u.surface.value,i)
   }
  }}
}

async function run(){
 await validatePackets()
 const standard=harness(),court=standard.start(false)
 court.show(367)
 await court.sharpen(367,0)
 assert.deepEqual(standard.requests,['detail/367.bin'])
 assert(!court.nativeDetail)
 standard.check(standard.textures[0])

 const lab=harness(),stream=lab.start(true)
 for(const n of [367,667]){
  stream.show(n)
  await Promise.all([stream.sharpen(n,0),stream.sharpen(n,1)])
  assert(stream.detailed&&stream.nativeDetail)
  const map=lab.textures.at(-1)
  lab.check(map)
  stream.show(n)
  await stream.sharpen(n,2)
  lab.check(map)
  assert.equal(map.disposed,0)
  stream.show(n+1)
  assert(!stream.detailed&&!stream.nativeDetail)
  lab.check(null)
  assert.equal(map.disposed,1)
  assert.equal(map.image.closed,1)
 }
 assert.equal(lab.redraws,2)
 assert.deepEqual(lab.requests,['lab/detail-hq/367.bin','lab/detail-hq/667.bin'])

 // Both switches keep the old texture until the replacement is ready.
 stream.show(667)
 await stream.sharpen(667,0)
 const current=lab.textures.at(-1)
 const switching=stream.setNative(false)
 lab.check(current)
 await switching
 assert.equal(current.disposed,1)
 assert(!stream.nativeDetail)
 lab.check(lab.textures.at(-1))
 await stream.setNative(true)
 assert(stream.nativeDetail)
 lab.check(lab.textures.at(-1))

 for(const failure of [
   ()=>new Response(null,{status:404}),
   ()=>new Response(new Uint8Array(4)),
   ()=>new Response(records.get('detail/367.bin')),
   ()=>{throw Error('Network unavailable')}
 ]){
   const h=harness(url=>url.startsWith('lab/')?failure():new Response(records.get(url)))
   const s=h.start(true)
   s.show(367)
   await s.sharpen(367,0)
   assert(s.detailed&&!s.nativeDetail)
   assert.deepEqual(h.requests,['lab/detail-hq/367.bin','detail/367.bin'])
   h.check(h.textures.at(-1))
   assert.equal(h.redraws,1)
 }

 // A seek aborts the request and must not trigger the normal packet fallback.
 const abort=harness((url,signal)=>new Promise((resolve,reject)=>{
  signal.addEventListener('abort',()=>reject(signal.reason),{once:true})
 }))
 const seeking=abort.start(true)
 seeking.show(667)
 const pending=seeking.sharpen(667,0)
 assert.equal(seeking.show(500),false) // destination geometry still pending
 await pending
 abort.check(null)
 assert.deepEqual(abort.requests,['lab/detail-hq/667.bin'])

 // Simulate an unabortable bitmap decode that resolves after an A-B-A seek.
 const started=Promise.withResolvers(),release=Promise.withResolvers()
 let first=true
 const race=harness(undefined,async()=>{
  if(first){first=false;started.resolve();await release.promise}
 })
 const again=race.start(true)
 again.show(367)
 const old=again.sharpen(367,0)
 await started.promise
 again.show(667);again.show(367)
 await again.sharpen(367,0)
 release.resolve()
 await old
 race.check(race.textures[0])
 assert.equal(race.textures[1].image.closed,1)
 assert.equal(race.textures[1].disposed,1)
 assert.equal(race.redraws,1)
 console.log('Native atlas dimensions, camera metadata, fallback, reuse, cancellation and late bitmap disposal passed.')
}

const timeout=setTimeout(()=>{throw Error('Detail request did not settle')},15000)
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>clearTimeout(timeout))
