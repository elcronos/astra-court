const fs=require('fs'),cp=require('child_process');
const records=JSON.parse(fs.readFileSync('/tmp/astra-ref-study/refs.json'));
async function processItem(k){
const {cam,n,x,y,pix,src}=records[k],prefix=src.slice(0,-4),w=pix+96,h=2*pix+96;
if(!fs.existsSync(prefix+'.rgb')){
 await new Promise((yes,no)=>cp.execFile('ffmpeg',['-hide_banner','-v','error','-threads','2','-ss',((n-4)/25).toFixed(2),'-i','/tmp/long-inspect/view_'+String(cam).padStart(3,'0')+'.mp4','-vf','crop='+[w,h,x-48,y-48].join(':'),'-frames:v','9','-f','rawvideo','-pix_fmt','rgb24','-y',prefix+'.rgb'], (e)=>e?no(e):yes()));
}
const a=fs.readFileSync(prefix+'.rgb'),b=cp.execFileSync('ffmpeg',['-v','error','-i','/tmp/astra-ref-study/pub/'+src,'-f','rawvideo','-pix_fmt','rgb24','-']),s=4*w*h*3;
let error=0;
for(let r=0;r<2*pix;r++)for(let c=0;c<3*pix;c++)error+=Math.abs(a[s+3*((r+48)*w+48)+c]-b[r*3*pix+c]);
console.log(prefix,w,h,a.length,'centre MAD',error/b.length)
}
Promise.all([2,4,5,7,9,10,11].map(processItem))
