const fs = require('node:fs'), cp=require('node:child_process'),assert=require('node:assert/strict'), path=require('node:path')
const root=process.env.ROOT||path.resolve(__dirname,'../../..')
const stride = [1,128,20480]
const W=160,H=384,Q=W*H
function decode(bytes){
 const count=bytes.readUInt16LE(12),geom=[],cells=[],flags=[],lookup=new Map(),faces=[]
 let c=0,at=14
 for(let j=0;j<count;j++){
  let chunk=0,m=0
  do{chunk=bytes[at++];c+=(chunk&127)<<m;m+=7}while(chunk>=128)
  cells[j]=c;lookup.set(c,j)
  const x=bytes.readUInt16LE(at)
  flags[j]=x&15;at+=6
  geom.push([(c%128-64+((x>>4)&15)/15)*.0195,(((c/128)|0)%160-73+((x>>8)&15)/15)*.0195,(((c/20480)|0)-64+(x>>12)/15)*.0195])
 }
 for(let j=0;j<count;j++)for(let bit=0;bit<3;bit++)if(flags[j]&(1<<bit)){
  let dx=stride[(bit+1)%3],dy=stride[(bit+2)%3]
  if(!(flags[j]&8))[dx,dy]=[dy,dx]
  const a=lookup.get(cells[j]-dx),b=lookup.get(cells[j]-dx-dy),d=lookup.get(cells[j]-dy)
  if(a==null||b==null||d==null){throw Error("mesh gap")}
  faces.push([j,a,b],[j,b,d])
 }
 for(let pass=0;pass<2;pass++){
  const adj=geom.map(v=>[0,0,0,0])
  for(let t of faces)for(let m=0;m<3;m++){
   const a=adj[t[m]],b=geom[t[(m+1)%3]]
   for(let r=0;r<3;r++)a[r]+=b[r]
   a[3]++
  }
  for(let j=0;j<count;j++){
   const n=adj[j][3]
   if(n)for(let r=0;r<3;r++)geom[j][r]=geom[j][r]*.43+.57*adj[j][r]/n
  }
 }
 for(const v of geom)if(1.39+v[1]<.095){
  const t=Math.max(0,Math.min(1,(1.39+v[1]-.026)/.069))
  v[1]=Math.max(-1.389,v[1]-.019*(1-t*t*(3-2*t)))
 }
 return {geom,faces,at}
}
function raster({geom,faces},P){
 const coords=geom.map(([x,y,z])=>{
  const dot=k=>P[k]*x+P[k+1]*y+P[k+2]*z
  return [80+dot(0)/(1+dot(6)),168+dot(3)/(1+dot(6))]
 })
 const out=new Uint8Array(160*384)
 for(let [i,j,k] of faces){
  let [x,y]=coords[i],[u,v]=coords[j],[s,t]=coords[k]
  const x0=Math.max(0,Math.ceil(Math.min(x,u,s))),x1=Math.min(W-1,Math.floor(Math.max(x,u,s)))
  const y0=Math.max(0,Math.ceil(Math.min(y,v,t))),y1=Math.min(H-1,Math.floor(Math.max(y,v,t)))
  u-=x;v-=y;s-=x;t-=y
  const det=u*t-v*s
  if(!det)continue
  for(let r=y0;r<=y1;r++)for(let c=x0;c<=x1;c++){
   let dx=c-x,dy=r-y
   const a=(dx*t-dy*s)/det,b=(dy*u-dx*v)/det
   if(a>=0&&b>=0&&a+b<=1)out[c+W*r]=1
  }
 }
 return out
}
const colors=[[10,17,25],[248,105,89],[84,181,255],[221,230,233],[12,22,32],[247,142,88],[109,185,255],[124,232,198]]
let all=[[],[]];
const measure=rows=>[0,1,2].map(k=>Number((rows.reduce((s,r)=>s+r[k],0)/rows.length).toFixed(4)))
for(const n of [170,475]){
 let bank=Buffer.from(fs.readFileSync(path.join(root,'world/frames-hq/'+n+'.js'),'utf8').split('"')[1],'base64')
 bank=bank.subarray(decode(bank).at)
 const skip=52,S=H-skip,V=[0,2,4,6,8,10],sheet=Buffer.alloc(9*W*V.length*S*3)
 for(let k=1;k<10;k++){
  const id=n+'-'+k
  const original=decode(bank)
  bank=bank.subarray(original.at)
  const fresh=decode(fs.readFileSync(path.join(process.env.GEO_OUT||__dirname,id+'.bin')))
  const mats=fs.readFileSync(path.join(__dirname,'frame'+id+'.dat')),m=new Float32Array(mats.buffer,mats.byteOffset+12+12+144+2652,108)
  const mask=fs.readFileSync(path.join(process.env.MASK_DIR||'/tmp/astra-team-seg',id+'.bin'))
  const metrics = [[],[]]
  for(let v=0;v<12;v++){
   const P=m.subarray(9*v,9*v+9),truth=mask.subarray(v*Q,v*Q+Q)
   let A=raster(original,P),B=raster(fresh,P)
   let line=[id,v*3]
   for(const [idx,M] of [A,B].entries()){
    let i=0,u=0,gt=0
    for(let q=0;q<Q;q++){
     let a=M[q],b=truth[q]>=128
     if(a&&b)i++;if(a||b)u++;if(b)gt++
    }
    const iou=i/u,spill=u-gt,miss=gt-i
    line.push((iou*100).toFixed(1),spill,miss)
    if(gt>2000){metrics[idx].push([iou,spill,miss]);all[idx].push([iou,spill,miss])}
   }
   if(process.env.DETAIL)console.log(line.join('\t'))
   if(!V.includes(v))continue
   for(let y=skip;y<H;y++)for(let x=0;x<W;x++){
    const q=x+y*W,d=3*((k-1)*W+x+9*W*(V.indexOf(v)*S+y-skip))
    const z=B[q]+2*(truth[q]>=128)+4*A[q]
    let col=colors[z]
    if(process.env.OUTLINE)col=B[q]?[221,230,233]:[10,17,25]
    for(let j=0;j<3;j++)sheet[d+j]=col[j]
   }
  }
  console.log(id,metrics.map(measure), metrics[0].length)
 }
 if(!process.env.SUMMARY){
  const target=path.join(process.env.GEO_OUT||__dirname,'fit'+n)
  fs.writeFileSync(target+'.rgb',sheet)
  try{
   cp.execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',(9*W)+'x'+(S*V.length),'-i',target+'.rgb','-frames:v','1','-y',target+'.png'])
  }finally{fs.unlinkSync(target+'.rgb')}
 }
}
console.log('TOTAL',all.map(measure),all[0].length)
