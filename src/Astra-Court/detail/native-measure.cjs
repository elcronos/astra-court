'use strict'

// Encoding fidelity only. The reference is the same calibrated JPEG used by
// the packer. This does not compare anatomy or evaluate a held-out camera.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const sharp=require('sharp')
const root=path.resolve(__dirname,'../../..')
const source=process.env.ASTRA_HQ_INPUT||path.join(root,'src/world/frames-hq')

async function pixels(input,w,h,channels){
 const {data,info}=await sharp(input).raw().toBuffer({resolveWithObject:true})
 assert.deepEqual([info.width,info.height,info.channels],[w,h,channels])
 return data
}
async function measure(n){
 const jpeg=Buffer.from(fs.readFileSync(path.join(source,n+'.js'),'utf8').split('"')[5],'base64')
 const reference=await pixels(jpeg,2560,3840,3)
 const packet=folder=>{
  const data=fs.readFileSync(path.join(root,folder,n+'.bin'))
  return data.subarray(4+data.readUInt32LE())
 }
 const normal=await pixels(packet('detail'),1800,2304,4)
 const native=await pixels(packet('lab/detail-hq'),2400,3072,4)
 let samples=0,normalError=0,nativeError=0
 for(let slot=0;slot<120;slot++){
  // Source cells are 16 across, the two published atlases are 15 across.
  const cell=slot%15*160+Math.floor(slot/15)*384*2400
  const origin=slot%16*160+Math.floor(slot/16)*384*2560
  for(let y=1;y<383;y++)for(let x=1;x<159;x++){
   const i=4*(cell+x+y*2400)
   if(native[i+3]!==255)continue
   const u=(slot%15*160+x+.5)*.75-.5,v=(Math.floor(slot/15)*384+y+.5)*.75-.5
   const a=Math.floor(u),b=Math.floor(v),fx=u-a,fy=v-b
   const j=4*(a+b*1800),row=4*1800
   // Restrict comparisons to a fully opaque shared footprint. Do not infer
   // any colour under transparent pixels or mix those into the measurement.
   if(normal[j+3]!==255||normal[j+7]!==255||normal[j+row+3]!==255||normal[j+row+7]!==255)continue
   const ref=3*(origin+x+y*2560)
   for(let c=0;c<3;c++){
    const base=j+c
    const colour=(1-fy)*((1-fx)*normal[base]+fx*normal[base+4])+
                 fy*((1-fx)*normal[base+row]+fx*normal[base+row+4])
    normalError+=Math.abs(reference[ref+c]-colour)
    nativeError+=Math.abs(reference[ref+c]-native[i+c])
   }
   samples++
  }
 }
 assert(samples>100000)
 console.log(JSON.stringify({frame:n,sharedPixels:samples,
  ordinaryMAE:normalError/(samples*3),nativeMAE:nativeError/(samples*3)}))
}

;(async()=>{for(const n of [367,667])await measure(n)})()
 .catch(error=>{console.error(error);process.exitCode=1})
