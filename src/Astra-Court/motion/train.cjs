const fs=require('node:fs'),path=require('node:path'),source=require('./source.cjs')
const posCount=8,colorCount=128
const pHist=new Uint32Array(4096*256),cHist=new Uint32Array(65536*2)
for(let n=0;n<700;n+=7)source(n).forEach((m,k)=>{
 for(let i=0;i<m.count;i++){
   pHist[4096*m.patterns[i]+(m.codes[i]>>4)]++
   cHist[(k<5?0:65536)+m.colors[i]]++
 }
})
// Train deterministic centroids in each occupancy class, and separate palettes
// for white and navy players. Use integer RGB565 representatives for colour.
function train(hist,N,color){
 const size=hist.length,X=new Int16Array(size),Y=new Int16Array(size),Z=new Int16Array(size)
 const valid=[]
 for(let i=0;i<size;i++){
  if(hist[i])valid.push(i)
  X[i]=color?(i>>11)*2:i&15
  Y[i]=color?(i>>5)&63:(i>>4)&15
  Z[i]=color?(i&31)*2:i>>8
 }
 const lut=Buffer.alloc(size),centers=new Uint16Array(N),count=new Float64Array(N)
 let error=0
 if(valid.length){
   let seed=6101
   const distance=new Float64Array(valid.length).fill(1)
   for(let t=0;t<N;t++){
     let sum=0
     const p=centers[t-1]
     for(let j=0;j<valid.length;j++){
       const i=valid[j]
       if(t)distance[j]=Math.min(distance[j],(X[i]-X[p])**2+(Y[i]-Y[p])**2+(Z[i]-Z[p])**2)
       sum+=hist[i]*distance[j]
     }
     seed=(Math.imul(seed,1664525)+1013904223)>>>0
     let target=seed/4294967296*sum
     for(let j=0;j<valid.length;j++){
       if((target-=hist[valid[j]]*distance[j])<=0){centers[t]=valid[j];break}
     }
   }
   for(let pass=0;pass<16;pass++){
     const sx=new Float64Array(N),sy=new Float64Array(N),sz=new Float64Array(N)
     count.fill(0);error=0
     for(const i of valid){
       const x=X[i],y=Y[i],z=Z[i],m=hist[i]
       let best=0,dist=Infinity
       for(let t=0;t<N;t++){
         const p=centers[t],d=(x-X[p])**2+(y-Y[p])**2+(z-Z[p])**2
         if(d<dist){best=t;dist=d}
       }
       sx[best]+=x*m;sy[best]+=y*m;sz[best]+=z*m;count[best]+=m;error+=dist*m
     }
     let changed=0
     for(let t=0;t<N;t++)if(count[t]){
       const w=count[t],x=sx[t]/w,y=sy[t]/w,z=sz[t]/w
       const val=color?(Math.round(x/2)<<11|Math.round(y)<<5|Math.round(z/2)):(Math.round(x)|Math.round(y)<<4|Math.round(z)<<8)
       if(val!==centers[t])changed++
       centers[t]=val
     }
     if(!changed)break
   }
   const sorted=Array.from(centers,(_,i)=>i).sort((a,b)=>count[b]-count[a]).map(t=>centers[t])
   centers.set(sorted)
   for(let i=0;i<size;i++){
    const x=X[i],y=Y[i],z=Z[i]
    let best=0,dist=Infinity
    for(let t=0;t<N;t++){
     const p=centers[t],d=(x-X[p])**2+(y-Y[p])**2+(z-Z[p])**2
     if(d<dist){best=t;dist=d}
    }
    lut[i]=best
   }
 }else{
   // Unobserved binary configurations are rare. Retain cell-centre placement.
   centers.fill(0x888)
 }
 return {lut,centers,error}
}
function output(hist,size,n,color){
 let total=0,err=0
 const dictionary=[],lookup=[]
 for(let i=0;i<hist.length;i+=size){
   const {lut,centers,error}=train(hist.subarray(i,i+size),n,color)
   total+=hist.subarray(i,i+size).reduce((a,b)=>a+b,0)
   err+=error
   lookup.push(lut);dictionary.push(Buffer.from(centers.buffer))
 }
 console.log({color,n,total,rmse:Math.sqrt(err/total/(color?3:1))*(color?4:1.3)})
 return [Buffer.concat(dictionary),Buffer.concat(lookup)]
}
const [pos,plut]=output(pHist,4096,posCount,false),[color,clut]=output(cHist,65536,colorCount,true)
fs.writeFileSync(path.join(__dirname,'codebook.bin'),Buffer.concat([pos,color,plut,clut]))
