const fs=require('fs'),cp=require('child_process');
const run=(bin,args,input)=>cp.execFileSync(bin,args,{input,maxBuffer:20e6});
const ff=(buf,w,h,filter)=>run('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-','-vf',filter,'-f','rawvideo','-pix_fmt','rgb24','-'],buf);
const records=JSON.parse(fs.readFileSync('/tmp/astra-ref-study/refs.json'));
let dr=[];
for(const item of [2,4,5,7,9,10,11]){
 const {src,pix:n}=records[item],w=n+96,h=2*n+96,f=src.slice(0,-4);
 const a=fs.readFileSync(f+'.rgb'),center=a.subarray(4*w*h*3,5*w*h*3);
 const expected=ff(center,w,h,'crop='+n+':'+(2*n)+':48:48');
 for (const flags of ['bicubic','area']){
  const low=ff(a,w,h,'scale='+w/2+':'+h/2+':flags='+flags+',pad=iw+48:ih+48:24:24:color=black');
  const ow=n/2+96,oh=n+96,one=low.subarray(4*ow*oh*3,5*ow*oh*3);
  const b=ff(one,ow,oh,'scale=iw*2:ih*2:flags=bicubic,crop='+n+':'+(2*n)+':96:96');
  const res=run('./msr',[String(n/2),'.68','5'],low);
  const sharp=run('./msr',[String(n/2),'1.10','7'],low);
  const single=run('./msr',[String(n/2),'.68','5'],Buffer.concat(Array(9).fill(one)));
  const psnr=arr=>{
   if(arr.length!==expected.length)throw new Error('size mismatch');
   let err=0;
   for(let i=0;i<arr.length;i++)err+=(arr[i]-expected[i])**2;
   return (10*Math.log10(255**2*arr.length/err));
  };
  const p=[b,res,sharp,single].map(psnr);
  dr.push([flags,p]);console.log(f,flags,p.map(v=>v.toFixed(4)));
 }
}
for(const flag of ['area','bicubic']){
 const d=dr.filter(([v,p])=>v===flag).map(([_,p])=>p);
 console.log(flag,'Mean PSNR bicubic / conservative / sharp / repeated center',d[0].map((_,i)=>d.reduce((acc,p)=>acc+p[i],0)/d.length));
}
