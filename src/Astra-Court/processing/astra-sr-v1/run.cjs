const fs = require('node:fs'), assert=require('node:assert/strict'), {execFileSync} = require('node:child_process')
const ort = require('onnxruntime-node')
const frames=JSON.parse(fs.readFileSync('/tmp/astra-ref-study/refs.json'))
const picks=[frames[1],frames[8],frames[0],frames[3]]
const ffmpeg=(a,input)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...a],{input,maxBuffer:32*1024*1024})
const raw=(w,h)=>['-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','pipe:0']
const dataOut=['-pix_fmt','rgb24','-f','rawvideo','pipe:1']
const sel=(field,idx)=>field[idx]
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
async function test(model){
 const net=await session(model)
 for(let {src,cam,n,pix:w,x,y} of picks){
  const size=[w,2*w]
  const orig=ffmpeg(['-ss',(n/25).toFixed(2),'-i','/tmp/long-inspect/view_'+String(cam).padStart(3,'0')+'.mp4','-vf','crop='+w+':'+(w*2)+':'+x+':'+y,'-frames:v','1',...dataOut])
  const ref=ffmpeg(['-i','/tmp/astra-ref-study/pub/'+src,...dataOut])
  assert(orig.equals(ref),'mismatched source')
  ffmpeg([...raw(...size),'-vf','scale=4*iw:4*ih:flags=bicubic','bic-'+src],orig)
  console.time(model+' '+src)
  const sr=await enhance(net,orig,...size)
  ffmpeg([...raw(w*4,w*8),model+'-'+src],sr)
  console.timeEnd(model+' '+src)
 }
}
if(require.main===module)test(process.argv[2]||'real4').catch(e=>{console.error(e);process.exitCode=1})
module.exports={ffmpeg,raw,dataOut,enhance,session,picks}
