const {ffmpeg,raw,dataOut,picks}=require('./run.cjs')
const {execFileSync}=require('node:child_process'),fs=require('node:fs')
const read=(file,...args)=>ffmpeg(['-i',file,...args,...dataOut])
const temporal='/tmp/astra-msr/'
function fuse(x,y,w,h){
 if (x.length!==y.length||x.length!==w*h*3)throw Error('mismatched dimensions')
 const n=w*h, score=new Float32Array(n),acc=new Float32Array(n),z=Buffer.alloc(x.length)
 // x is the multi-frame result. y is neural SR. Smooth the local difference
 // before gating the neural contribution to avoid pixel-to-pixel clipping.
 for(let j=0;j<n;j++){
  const p=j*3
  score[j]=Math.abs(.299*(x[p]-y[p])+.587*(x[p+1]-y[p+1])+.114*(x[p+2]-y[p+2]))
 }
 const blur=(a,b,s,start,end,count,width)=>{
  const weight=[1,4,6,4,1]
  for(let k=start;k<end;k+=width)for(let i=0;i<count;i++){
    let v=0
    for(let t=-2;t<=2;t++)v+=weight[t+2]*a[k+Math.max(0,Math.min(count-1,i+t))*s]
    b[k+i*s]=v/16
  }
 }
 blur(score,acc,1,0,n,w,w);blur(acc,score,w,0,w,h,1)
 for(let j=0;j<n;j++){
  const t=.14+.59/(1+(score[j]/12)**2)
  for(let c=3*j;c<3*j+3;c++)z[c]=Math.round(x[c]+(y[c]-x[c])*t)
 }
 return z
}
if(process.argv[2]==='atlases'){
 for(const n of [170,475]){
  const w=1280,h=2304
  const x=read(temporal+'atlas'+n+'.png'),y=read('atlas'+n+'.jpg')
  const z=fuse(x,y,w,h)
  ffmpeg([...raw(w,h),'-frames:v','1','-pix_fmt','yuvj444p','-q:v','1','hybrid'+n+'.jpg'],z)
  console.log('wrote',n,z.length)
 }
}else{
 for(const {src,pix:w} of picks){
  const bytes=fs.readFileSync(temporal+src.replace('.png','.rgb'))
  const msr=execFileSync(temporal+'msr',[String(w),'0.88','6'],{input:bytes,maxBuffer:16*1024*1024})
  ffmpeg([...raw(w*2,w*4),'temporal-'+src],msr)
  const x=ffmpeg([...raw(w*2,w*4),'-vf','scale=iw*2:ih*2:flags=bicubic',...dataOut],msr),y=read('real4-'+src)
  const z=fuse(x,y,w*4,w*8)
  ffmpeg([...raw(w*4,w*8),'hybrid-'+src],z)
  console.log('wrote',src,z.length)
 }
}
