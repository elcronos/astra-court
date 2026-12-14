const {ffmpeg,raw,dataOut,enhance,session}=require('./runtime.cjs')
const fs=require('node:fs')
;(async()=>{
 const net=await session(process.env.ASTRA_MODEL||'/tmp/astra-sr-v1/real4')
 for(let k=1;k<=9;k++) for(const n of [170,475]){
  const out=n+'-'+k+'.jpg'
  if(fs.existsSync(out))continue
  const tiles=[]
  for(let i=0;i<36;i+=3){
   const date=Date.now()
   const rgb=ffmpeg(['-threads','1','-i','/tmp/worldhd/v'+i+'/'+n+'.jpg','-vf','crop=160:384:'+(160*k)+':0',...dataOut])
   const sr=await enhance(net,rgb,160,384)
   tiles.push(ffmpeg([...raw(640,1536),'-vf','scale=320:768:flags=lanczos',...dataOut],sr))
   console.log(n,k,i,(Date.now()-date)+'ms')
  }
  ffmpeg([...raw(320,768),'-vf','tile=4x3','-frames:v','1','-pix_fmt','yuvj444p','-q:v','1','partial-'+out],Buffer.concat(tiles))
  fs.renameSync('partial-'+out,out)
  console.log('ready',out)
 }
})().catch(e=>{console.error(e);process.exitCode=1})
