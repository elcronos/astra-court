const {fs,ffmpeg,f32,rawOut}=require('./tools.cjs'),prompts=require('./prompts.cjs')
const area=160*384,W=320,H=768,wide=W*4
const use={}
const clamps=t=>Math.min(255,Math.max(0,t))
const write=(name,input,width,height,planes)=>ffmpeg(['-f','rawvideo','-pix_fmt',planes,'-s',width+'x'+height,'-i','pipe:0','-frames:v','1',name],input)
for(const n of [170,475]){
 const masks=Buffer.alloc(12*area),large=Buffer.alloc(12*area*4),raw=ffmpeg(['-i','/tmp/astra-msr/atlas'+n+'.png',...rawOut])
 const test=Buffer.alloc(3*area*12)
 for(let c=0;c<36;c+=3){
  const j=c/3
  if(!prompts[n][c])continue
  let logit=f32('cache/res'+n+'-'+c+'.bin'),q=JSON.parse(fs.readFileSync('cache/res'+n+'-'+c+'.json'))
  const take=use[n+'-'+c]??q.indexOf(Math.max(...q))
  function sample(x,y){
   const u=(x+.5)*256/W-.5,v=(y-192+.5)*256/576-.5
   if(v<0||v>=255||u<0||u>=255)return 0
   const a=Math.floor(u),b=Math.floor(v),tx=u-a,ty=v-b
   const p=take*65536+256*b+a
   const l=(1-ty)*((1-tx)*logit[p]+tx*logit[p+1])+ty*((1-tx)*logit[p+256]+tx*logit[p+257])
   return Math.round(255/(1+Math.exp(-1.28*l)))
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)large[j*W*H+y*W+x]=sample(x,y)
  for(let y=0;y<H/2;y++)for(let x=0;x<W/2;x++){
   const i=(j*H+y*2)*W+x*2,u=(j%4)*160+x,v=Math.floor(j/4)*384+y
   const m=Math.round((large[i]+large[i+1]+large[i+W]+large[i+1+W])/4)
   masks[j*area+y*160+x]=m
   const t=(v*640+u)*3,s=t*4-u*6
   for(let k=0;k<3;k++)test[t+k]=Math.round(raw[s+k]*m/255+[23,35,45][k]*(1-m/255))
  }
 }
 fs.writeFileSync('mask'+n+'.bin',masks)
 fs.writeFileSync('mask2x'+n+'.bin',large)
 write('check'+n+'.png',test,640,1152,'rgb24')
}
