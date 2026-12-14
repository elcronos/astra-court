const fs=require('node:fs'), path=require('node:path'), {execFileSync:exec}=require('node:child_process')
const {numbers,pose,ball}=require('../depth/long-replay.json')
const {M,T}=require('../depth/longcourt.json')
const stations=require('../depth/longposes.json').filter((_,i)=>!(i%3)).map(p=>M.map((v,i)=>v.reduce((r,x,k)=>r+x*p.C[k],T[i])))
const out=path.join(__dirname,'site/data/')
const read=fs.readFileSync,write=fs.writeFileSync
const root=process.env.ASTRA_WORK||path.resolve(__dirname,'processing')
const geo=root+'/astra-team-geo/',sr=root+'/astra-team-sr/',seg=root+'/astra-team-seg/'
function run(cmd,args,input){return exec(cmd,args,{input,maxBuffer:32e6})}
function art(n,k){
 const id=n+'-'+k,source=k?sr+'hybrid'+id+'.jpg':root+'/astra-sr-v1/hybrid'+n+'.jpg'
 const mask=k?seg+id+'.bin':root+'/astra-seg/mask2x'+n+'.bin'
 const target=out+id
 if(!fs.existsSync(source)&&process.env.PREVIEW)return
 if(['','-hd'].every(s=>fs.existsSync(target+s+'.webp')&&[source,mask].every(f=>fs.statSync(f).mtimeMs<fs.statSync(target+s+'.webp').mtimeMs)))return
 const raw=read(mask),W=1280,H=2304,rgba=run('ffmpeg',['-v','error','-i',source,'-pix_fmt','rgba','-f','rawvideo','-'])
 const w=k?160:320,h=k?384:768,a=w*h,s=W/(w*4)
 if(raw.length!==a*12||rgba.length!==4*W*H)throw Error('Unexpected dimensions '+id)
 // The alpha channel measures how far inside this player's silhouette a sample is.
 // Discard unobserved cameras and the background before encoding for the web.
 for(let j=0;j<12;j++){
   const d=new Float32Array(a)
   for(let i=0;i<a;i++)if(raw[j*a+i]>=128&&i>=w&&i<a-w&&i%w>0&&i%w<w-1)d[i]=99
   for(const t of [1,-1])for(let i=t===1?0:a-1;i>=0&&i<a;i+=t)if(d[i])d[i]=Math.min(d[i],1+d[i-t],1+d[i-t*w],1.414+d[i-t*w-1],1.414+d[i-t*w+1])
   for(let y=0;y<h*s;y++)for(let x=0;x<w*s;x++){
     const i=Math.floor(y/s)*w+Math.floor(x/s)
     const p=4*(W*(Math.floor(j/4)*s*h+y)+(j%4)*w*s+x)
     if(!d[i])rgba.fill(0,p,p+4)
     rgba[p+3]=Math.min(255,Math.max(0,Math.round((d[i]*s-.7)*39)))
   }
 }
 const png=run('ffmpeg',['-v','error','-f','rawvideo','-s',W+'x'+H,'-pix_fmt','rgba','-i','-','-frames:v','1','-c:v','png','-f','image2pipe','-'],rgba)
 for(const hi of [false,true]){
   const file=target+(hi?'-hd':'')+'.webp'
   run('cwebp',['-quiet','-q',hi?'94':'89','-m','3',...(hi?[]:['-resize','640','1152']),'-o',file,'--','-'],png)
 }
 console.log('Packed',id)
}
const data={numbers,stations,moments:[]}
for(const n of [170,475]){
 const [,,,proj]=read(path.resolve(__dirname,'../world/frames-hq/'+n+'.js'),'utf8').split('"')
 const p=Buffer.from(proj,'base64').subarray(0,10*108*4)
 const meshes=numbers.map((v,k)=>read(k?geo+n+'-'+k+'.bin':root+'/astra-mask-geo/'+n+'.bin'))
 const counts=meshes.map(buf=>buf.readUInt16LE(12))
 if(counts.some(c=>c<1200||c>30000)||p.length!==4320)throw Error('Broken mesh')
 write(out+n+'.bin',Buffer.concat([p,...meshes]))
 data.moments.push({n,ball:ball[n],pose:pose[n].slice(0,10),counts})
 if(fs.existsSync(geo+n+'.glb'))fs.copyFileSync(geo+n+'.glb',out+n+'.glb')
}
write(out+'scene.json',JSON.stringify(data))
for(const n of [170,475])for(let k=0;k<10;k++)art(n,k)
