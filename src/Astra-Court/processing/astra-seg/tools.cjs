const fs=require('node:fs'),cp=require('node:child_process')
const ort=require(process.env.ORT_PATH||'onnxruntime-node')
const f32=f=>{let b=fs.readFileSync(f);return new Float32Array(b.buffer,b.byteOffset,b.byteLength/4)}
const nw=(path)=>ort.InferenceSession.create('models/'+path+'.onnx',{intraOpNumThreads:6,interOpNumThreads:1})
const ffmpeg=(args,input)=>cp.execFileSync('ffmpeg',['-loglevel','error','-y',...args],{input,maxBuffer:48e6})
const rawOut=['-pix_fmt','rgb24','-f','rawvideo','pipe:1']
const getTensor=(type,values,dims)=>new ort.Tensor(type,values,dims)
const F=(a,d)=>getTensor('float32',Float32Array.from(a),d)
const path=(n,c,j)=>'cache/'+n+'-'+c+'-'+j+'.bin'
module.exports={fs,cp,ort,f32,nw,ffmpeg,rawOut,getTensor,F,path}
