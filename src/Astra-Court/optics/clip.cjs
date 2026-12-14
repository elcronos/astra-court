// Offline pinhole rectification for the calibrated Long360 sideline lens.
// Run with node clip.cjs. The high-resolution source stays local.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const dir=path.resolve(__dirname,'../site/media')
fs.mkdirSync(dir,{recursive:true})
const p=require('../../depth/longposes.json')[30],{M,T}=require('../../depth/longcourt.json')
const w=3840,h=1920,f=4518,files=[]
const dot=(a,b)=>a.reduce((s,v,j)=>s+b[j]*v,0)
const C=M.map((r,j)=>T[j]+dot(r,p.C))
const axes=p.R.map((r,j)=>M.map(row=>dot(r,row)/Math.hypot(...row)*(j===0?1:-1)))
const fov=360/Math.PI*Math.atan(h/(2*f))
console.log({C,axes,fov})
const [k1,k2,p1,p2]=p.dist
const hMap=new Uint16Array(w*h),vMap=new Uint16Array(w*h)
for(let j=0;j<h;j++){
 const y=(j+.5-h/2)/f
 for(let i=0;i<w;i++){
   const x=(i+.5-w/2)/f,r=x*x+y*y,t=1+r*(k1+r*k2)
   const px=Math.floor(p.K[0][2]+p.K[0][0]*(x*t+2*p1*x*y+p2*(r+2*x*x)))
   const py=Math.floor(p.K[1][2]+p.K[1][1]*(y*t+p1*(r+2*y*y)+2*p2*x*y))
   if(px<0||px>=3840||py<0||py>=2160)throw Error('Outside recording')
   hMap[j*w+i]=px;vMap[j*w+i]=py
 }
}
const run=args=>execFileSync('ffmpeg',['-y','-v','error',...args],{stdio:'inherit'})
const clip=dir+'/replay.mp4'
const maps=[hMap,vMap].flatMap((a,i)=>{
 const f=path.join(require('node:os').tmpdir(),'astra-rectify-'+process.pid+'-'+i+'.raw')
 files.push(f);fs.writeFileSync(f,Buffer.from(a.buffer));return ['-f','rawvideo','-pix_fmt','gray16le','-s',w+'x'+h,'-framerate','25','-i',f]
})
try{
 run(['-i',process.env.SOURCE||'/tmp/long-inspect/view_030.mp4',...maps,
  // A mild depth-of-field treatment for the distant crowd lowers the cost
  // of frequent keyframes. The full court and every tracked body stay sharp.
  '-filter_complex',[
    '[0:v]format=yuv444p[src]',
    '[src][1:v][2:v]remap,scale=1920:960:flags=lanczos,setsar=1,format=yuv420p,split[raw][b]',
    '[b]gblur=sigma=2.6[blurred]',
    "[raw][blurred]blend=all_expr='A+(B-A)*clip((abs((Y/H)-0.474)-0.255)*16,0,1)'[out]"
  ].join(';'),
  '-map','[out]','-an','-map_metadata','-1','-frames:v','700','-r','25','-threads','6','-c:v','libx264',
  '-preset','medium','-crf','22','-g','25','-keyint_min','25','-sc_threshold','0','-profile:v','high','-level','4.1',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','iec61966-2-1','-movflags','+faststart',clip])
}finally{files.forEach(f=>fs.unlinkSync(f))}
run(['-ss','6.8','-i',clip,'-frames:v','1','-vf','scale=1280:640','-q:v','5',dir+'/poster.jpg'])
console.log(fs.statSync(clip).size)
