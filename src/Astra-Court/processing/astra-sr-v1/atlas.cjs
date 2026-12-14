const {ffmpeg,raw,dataOut,enhance,session}=require('./run.cjs')
const fs=require('node:fs')
;(async()=>{
 const model=process.argv[2]||'real4', net=await session(model)
 for(const n of [170,475]){
  const tiles=[]
  for(let i=0;i<36;i+=3){
   const date=Date.now()
   const rgb=ffmpeg(['-i','/tmp/worldhd/v'+i+'/'+n+'.jpg','-vf','crop=160:384:0:0',...dataOut])
   const sr=await enhance(net,rgb,160,384)
   tiles.push(ffmpeg([...raw(640,1536),'-vf','scale=320:768:flags=lanczos',...dataOut],sr))
   console.log(n,i,(Date.now()-date)+'ms')
  }
  const out='atlas'+n+'.jpg'
  ffmpeg([...raw(320,768),'-vf','tile=4x3','-frames:v','1','-pix_fmt','yuvj444p','-q:v','1',out],Buffer.concat(tiles))
  fs.copyFileSync(out,model+'-'+out)
 }
})().catch(e=>{console.error(e);process.exitCode=1})
