// Pack camera masks into one texture plus a map of safe sampling distance.
// The latter suppresses colour from the court on uncertain boundary pixels.
const {fs,ffmpeg}=require('./tools.cjs')
const w=320,h=768,a=w*h,wide=w*4
for(const n of [170,475]){
 const buf=fs.readFileSync('mask2x'+n+'.bin')
 const atlas=Buffer.alloc(wide*h*3),guard=Buffer.alloc(wide*h*3)
 for(let j=0;j<12;j++){
  let m=buf.subarray(j*a,(j+1)*a),d=new Float32Array(a)
  for(let i=0;i<a;i++){
   const x=i%w,y=(i/w)|0
   d[i]=(x===0||x===w-1||y===0||y===h-1||m[i]<128)?0:32
  }
  for(let s of [1,-1])for(let i=s===1?0:a-1;i>=0&&i<a;i+=s)if(d[i])d[i]=Math.min(d[i],1+d[i-s],1+d[i-s*w],1.414+d[i-s*w-1],1.414+d[i-s*w+1])
  for(let i=0;i<a;i++){
   const u=(i%w)+(j%4)*w, v=Math.floor(i/w)+Math.floor(j/4)*h,idx=u+wide*v
   atlas[idx]=m[i];guard[idx]=Math.min(255,Math.floor(Math.max(0,d[i]-.7)*39))
  }
 }
 for(const [name,pixels] of [['alpha',atlas],['guard',guard]]){
  ffmpeg(['-f','rawvideo','-pix_fmt','gray','-s','1280x2304','-i','pipe:0','-frames:v','1',name+n+'.png'],pixels)
 }
}
