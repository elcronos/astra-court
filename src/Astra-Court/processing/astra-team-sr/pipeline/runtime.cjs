const fs = require('node:fs'), assert=require('node:assert/strict'), {execFileSync} = require('node:child_process')
const ort = require('onnxruntime-node')
const ffmpeg=(a,input)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...a],{input,maxBuffer:32*1024*1024})
const raw=(w,h)=>['-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','pipe:0']
const dataOut=['-pix_fmt','rgb24','-f','rawvideo','pipe:1']
async function enhance(net,frame,w,h){
 const n=w*h
 assert.equal(frame.length,3*n)
 const rgb=new Float32Array(n*3)
 for(let x=0;x<n;x++)for(let c=0;c<3;c++)rgb[x+c*n]=frame[3*x+c]/255
 const res=await net.run({input:new ort.Tensor('float32',rgb,[1,3,h,w])})
 assert.deepEqual(res.output.dims,[1,3,h*4,w*4])
 const values=res.output.data,quarter=16*n, b=Buffer.alloc(3*quarter)
 for(let j=0;j<quarter;j++) for(let c=0;c<3;c++)b[3*j+c]=Math.max(0,Math.min(255,Math.round(values[j+c*quarter]*255)))
 return b
}
const session=model=>ort.InferenceSession.create(model+'.onnx',{intraOpNumThreads:6,interOpNumThreads:1,graphOptimizationLevel:'all'})
module.exports={ffmpeg,raw,dataOut,enhance,session}
