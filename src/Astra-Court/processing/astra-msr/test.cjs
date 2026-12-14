const fs=require('fs'),cp=require('child_process');
const run=(bin,args,input)=>cp.execFileSync(bin,args,{input,maxBuffer:20e6});
const ff=(buf,w,h,filter)=>run('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-','-vf',filter,'-f','rawvideo','-pix_fmt','rgb24','-'],buf);
const files=['v3-170','v3-475','v3-416','v21-139'];
for(const f of files){
 const n={'v3-170':128,'v3-475':182,'v3-416':182,'v21-139':164}[f],w=n+96,h=2*n+96;
 const a=fs.readFileSync(f+'.rgb'),center=a.subarray(4*w*h*3,5*w*h*3);
 const sr=run('./msr',[String(n)],a),single=run('./msr',[String(n)],Buffer.concat(Array(9).fill(center)));
 const srpng=run('ffmpeg',['-v','error','-i',f+'.png','-pix_fmt','rgb24','-f','rawvideo','-']);
 if(!sr.equals(srpng))throw new Error('SR does not match recorded output file');
 let diff=0,changed=0;
 for(let i=0;i<sr.length;i++){
  diff+=Math.abs(sr[i]-single[i]);changed+=Number(sr[i]!==single[i])
 }
 console.log(f,'SR reproduced; mean abs change from using neighbors',diff/sr.length,'fraction',changed/sr.length);
 const expected=ff(center,w,h,'crop='+n+':'+(2*n)+':48:48');
 for (const flags of ['area','bicubic']){
  const low=ff(a,w,h,'scale='+w/2+':'+h/2+':flags='+flags+',pad=iw+48:ih+48:24:24:color=black');
  const ow=n/2+96,oh=n+96,one=low.subarray(4*ow*oh*3,5*ow*oh*3);
  const b=ff(one,ow,oh,'scale=iw*2:ih*2:flags=bicubic,crop='+n+':'+(2*n)+':96:96');
  const results=[['.56','5'],['.68','5'],['.78','5'],['.85','5'],['.90','5'],['1.10','7']].map(opts => run('./msr',[String(n/2),...opts],low))
  const psnr=arr=>{
   if(arr.length!==expected.length)throw new Error('size mismatch');
   let err=0;
   for(let i=0;i<arr.length;i++)err+=(arr[i]-expected[i])**2;
   return (10*Math.log10(255**2*arr.length/err)).toFixed(3);
  };
  console.log('Synthetic',flags,'BT.601 RGB PSNR bicubic vs MSR',psnr(b),results.map(psnr));
 }
}
