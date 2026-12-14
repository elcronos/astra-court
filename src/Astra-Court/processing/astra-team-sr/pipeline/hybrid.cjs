const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const run=(bin,args,input)=>cp.execFileSync(bin,args,{input,maxBuffer:40e6});
const w=160,h=384,P=48,W=w+P*2,H=h+P*2,ow=w*2,oh=h*2;
const reflect=(q,N)=>q<0?-1-q:q>=N?2*N-1-q:q;
const sigma=process.argv[2]??'0.88',iters=process.argv[3]??'6';
const frames=process.argv.length>4?process.argv.slice(4).map(Number):[170,475];
for(let id=1;id<=9;id++)for(const n of frames){
 const file=n+'-'+id+'.jpg';
 const out='hybrid'+file;
 if(fs.existsSync(out)) continue;
 const start=Date.now();
 const buf=Buffer.alloc(1280*2304*3);
 for(let idx=0;idx<12;idx++){
  const c=3*idx;
  const data=run('ffmpeg',['-hide_banner','-loglevel','error','-threads','1','-start_number',String(n-4),'-i','/tmp/worldhd/v'+c+'/%d.jpg','-frames:v','9','-vf','crop=160:384:'+(id*160)+':0','-f','rawvideo','-pix_fmt','rgb24','-']);
  assert.equal(data.length,9*w*h*3);
  const padded=Buffer.alloc(9*W*H*3);
  for(let k=0;k<9;k++)for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const dst=((k*H+y)*W+x)*3,src=((k*h+reflect(y-P,h))*w+reflect(x-P,w))*3;
   padded[dst]=data[src];padded[dst+1]=data[src+1];padded[dst+2]=data[src+2];
  }
  const sr=run(__dirname+'/msr',[String(w),sigma,iters,String(h)],padded);
  assert.equal(sr.length,ow*oh*3);
  const row=Math.floor(idx/4),col=idx%4;
  for(let y=0;y<oh;y++)sr.copy(buf,3*((row*oh+y)*1280+col*ow),3*y*ow,3*(y+1)*ow);
 }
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

 const signal=new Int32Array(new SharedArrayBuffer(4))
 for(let i=0;i<300 && !fs.existsSync(file);i++)Atomics.wait(signal,0,0,200);
 const neural=run('ffmpeg',['-v','error','-i',file,'-pix_fmt','rgb24','-f','rawvideo','-']);
 const hybrid=fuse(buf,neural,1280,2304);
 run('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1280x2304','-i','-','-frames:v','1','-pix_fmt','yuvj444p','-q:v','1','-y','partial-'+out],hybrid);
 fs.renameSync('partial-'+out,out);
 console.log('ready',out,(Date.now()-start)+'ms');
}
