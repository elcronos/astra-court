const {fs,nw,ffmpeg,rawOut,getTensor,path}=require('./tools.cjs')
;(async()=>{
const enc=await nw('vision_encoder'),std=[.229,.224,.225],mu=[.485,.456,.406],l=1024*1024
for(const n of [475,170])for(const c of [3,21,24,27,0,33,6,9,12,15,18,30]){
 if(fs.existsSync(path(n,c,2).replace("cache","cache2")))continue
 const j=c/3,t=Date.now()
 const bytes=ffmpeg(['-i','/tmp/astra-sr-v1/atlas'+n+'.jpg','-vf','crop=320:576:'+(320*(j%4))+':'+(768*Math.floor(j/4)+192)+',scale=1024:1024:flags=bilinear',...rawOut])
 const rgb=new Float32Array(l*3)
 for(let k=0;k<3;k++)for(let i=0;i<l;i++)rgb[k*l+i]=(bytes[i*3+k]/255-mu[k])/std[k]
 const res=await enc.run({pixel_values:getTensor('float32',rgb,[1,3,1024,1024])})
 for(let k=0;k<3;k++)fs.writeFileSync(path(n,c,k).replace("cache","cache2"),Buffer.from(res['image_embeddings.'+k].data.buffer))
 console.log(n,c,Date.now()-t)
}
})()
