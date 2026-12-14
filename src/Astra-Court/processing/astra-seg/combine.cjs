const {fs,f32,ffmpeg,rawOut}=require('./tools.cjs')
const {constrain}=require('./constraints.cjs')
const prompts=require('./taps.cjs')
const W=320,H=768,A=W*H
const read=(k,n,c)=>{
 const path=k+'/res'+n+'-'+c,score=require('./'+path+'.json')
 const idx=score.indexOf(Math.max(...score))
 const dat=f32(path+'.bin').subarray(65536*idx,65536*(idx+1))
 return (x,y)=>{
  const u=(x+.5)*256/W-.5,v=(y-192+.5)*256/576-.5
  if(v<0||v>=255||u<0||u>=255)return -10
  const a=Math.floor(u),b=Math.floor(v),tx=u-a,ty=v-b,p=256*b+a
  return Math.min(7,Math.max(-7,(1-ty)*((1-tx)*dat[p]+tx*dat[p+1])+ty*((1-tx)*dat[p+256]+tx*dat[p+257])))
 }
}
function blur(m){
 const tmp=new Float32Array(A)
 for(let p=1;p<A-1;p++)tmp[p]=(m[p-1]+m[p]*2+m[p+1])*.25
 for(let p=W;p<A-W;p++)m[p]=Math.round((tmp[p-W]+tmp[p]*2+tmp[p+W])*.25)
}
function tidy(m){
 const flags=new Uint8Array(A),queue=new Int32Array(A)
 for(let k=0;k<A;k++){
  if(flags[k]||m[k]<128)continue
  let l=0,r=1;queue[0]=k;flags[k]=1
  while(l<r){
   let i=queue[l++]
   for(let u of [i-1,i+1,i-W,i+W])if(!flags[u]&&m[u]>=128&&Math.abs((i%W)-(u%W))<=1){queue[r++]=u;flags[u]=1}
  }
  if(r<120)for(let i=0;i<r;i++)m[queue[i]]=0
 }
}
for(const n of [170,475]){
 const yolo=fs.readFileSync('/tmp/astra-mask-yolo/mask2x'+n+'.bin')
 const raw=ffmpeg(['-i','/tmp/astra-msr/atlas'+n+'.png',...rawOut]),show=Buffer.alloc(12*A/4*3)
 const big=Buffer.alloc(A*12),small=Buffer.alloc(A*3)
 for(let c=0;c<36;c+=3){
  const t=c/3,m=big.subarray(A*t,A*(t+1))
  if(prompts[n][c]){
   const f=read('cache',n,c),g=read('cache2',n,c)
   for(let y=192;y<H;y++)for(let x=0;x<W;x++){
    let p=y*W+x
    const s=f(x,y)*.56+g(x,y)*.44,yScore=yolo[A*t+p]/255-.5
    m[p]=Math.round(255/(1+Math.exp(-2.8*(s+2.05*yScore))))
   }
   constrain(n,c,m);blur(m);tidy(m);blur(m)
   for(let i=0;i<m.length;i++)m[i]=Math.min(255,Math.max(0,Math.round((m[i]-127)*1.45+127)))
  }
  for(let y=0;y<384;y++)for(let x=0;x<160;x++){
    let k=2*y*W+2*x,v=Math.round((m[k]+m[k+1]+m[k+W]+m[k+W+1])/4)
    small[A/4*t+y*160+x]=v
    const u=(t%4)*160+x,b=Math.floor(t/4)*384+y,i=(b*640+u)*3
    for(let ch=0;ch<3;ch++)show[i+ch]=Math.round(raw[(b*2560+u*2)*3+ch]*v/255+[29,40,51][ch]*(1-v/255))
  }
 }
 fs.writeFileSync('mask'+n+'.bin',small);fs.writeFileSync('mask2x'+n+'.bin',big)
 ffmpeg(['-f','rawvideo','-pix_fmt','rgb24','-s','640x1152','-i','pipe:','-frames:v','1','combined'+n+'.png'],show)
}
