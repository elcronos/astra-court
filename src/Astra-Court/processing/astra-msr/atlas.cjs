const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const run=(bin,args,input)=>cp.execFileSync(bin,args,{input,maxBuffer:40e6});
const w=160,h=384,P=48,W=w+P*2,H=h+P*2,ow=w*2,oh=h*2;
const reflect=(q,N)=>q<0?-1-q:q>=N?2*N-1-q:q;
const sigma=process.argv[2]??'0.88',iters=process.argv[3]??'6';
const frames=process.argv.length>4?process.argv.slice(4).map(Number):[170,475];
for(const n of frames){
 const buf=Buffer.alloc(1280*2304*3),srcs=[];
 for(let idx=0;idx<12;idx++){
  const c=3*idx;
  const data=run('ffmpeg',['-hide_banner','-loglevel','error','-threads','1','-start_number',String(n-4),'-i','/tmp/worldhd/v'+c+'/%d.jpg','-frames:v','9','-vf','crop=160:384:0:0','-f','rawvideo','-pix_fmt','rgb24','-']);
  assert.equal(data.length,9*w*h*3);
  const padded=Buffer.alloc(9*W*H*3);
  for(let k=0;k<9;k++)for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const dst=((k*H+y)*W+x)*3,src=((k*h+reflect(y-P,h))*w+reflect(x-P,w))*3;
   padded[dst]=data[src];padded[dst+1]=data[src+1];padded[dst+2]=data[src+2];
  }
  const sr=run('./msr',[String(w),sigma,iters,String(h)],padded);
  assert.equal(sr.length,ow*oh*3);
  srcs.push(data.subarray(4*w*h*3,5*w*h*3));
  const row=Math.floor(idx/4),col=idx%4;
  for(let y=0;y<oh;y++)sr.copy(buf,3*((row*oh+y)*1280+col*ow),3*y*ow,3*(y+1)*ow);
 }
 const file='atlas'+n+'.png';
 run('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1280x2304','-i','-','-frames:v','1','-y',file],buf);
 const image=run('ffmpeg',['-v','error','-i',file,'-pix_fmt','rgb24','-f','rawvideo','-']);
 assert(image.equals(buf));
 for(let idx=0;idx<12;idx++){
  let errors=[];
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   let sum=0,count=0;
   for(let y=4;y<h-4;y+=2)for(let x=4;x<w-4;x+=2){
    let p=3*((Math.floor(idx/4)*oh+y*2+dy)*1280+idx%4*ow+x*2+dx);
    for(let i=0;i<3;i++,p++){
     const sample=(image[p]+image[p+3]+image[p+3840]+image[p+3843])*.25;
     sum+=Math.abs(srcs[idx][(y*w+x)*3+i]-sample);count++;
    }
   }
   errors.push({dx,dy,mae:sum/count});
  }
  errors.sort((a,b)=>a.mae-b.mae);
  console.log(file,'camera',3*idx,'best offset',errors[0].dx,errors[0].dy,'mae',errors[0].mae.toFixed(3));
  assert.equal(errors[0].dx,0);assert.equal(errors[0].dy,0);
 }
 run('ffmpeg',['-v','error','-i',file,'-vf','scale=640:1152:flags=area','-frames:v','1','-y','inspect'+n+'.png']);
}
