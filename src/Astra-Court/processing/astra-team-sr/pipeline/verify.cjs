const fs = require('node:fs')
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const w=160,h=384
const read = (file,width,height) => {
 const data=execFileSync('ffmpeg',['-v','error','-threads','1','-i',file,'-pix_fmt','rgb24','-f','rawvideo','pipe:1'],{maxBuffer:12e6})
 assert.equal(data.length,width*height*3)
 return data
}
const ref = new Map()
const signal=new Int32Array(new SharedArrayBuffer(4))
const stats=[]
for(let id=1;id<=9;id++)for(const n of [170,475])for(const version of ['','hybrid']){
 const file=version+n+'-'+id+'.jpg'
 for(let i=0;i<480 && !fs.existsSync(file);i++)Atomics.wait(signal,0,0,250)
 const img = read(file,1280,2304)
 const start=stats.length
 for(let i=0;i<12;i++){
  const camera=i*3, key='/tmp/worldhd/v'+camera+'/'+n+'.jpg'
  if(!ref.has(key))ref.set(key,read(key,2080,384))
  const raw=ref.get(key)
  const offsets=[]
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   let err=0,c=0
   for(let y=4;y<h-4;y+=2)for(let x=4;x<w-4;x+=2){
    let p=3*((Math.floor(i/4)*768+y*2+dy)*1280+(i%4)*320+x*2+dx)
    let q=3*(y*2080+id*160+x)
    for(let ch=0;ch<3;ch++,p++,q++){
     const mean=.25*(img[p]+img[p+3]+img[p+3840]+img[p+3843])
     err+=Math.abs(raw[q]-mean)
     c++
    }
   }
   offsets.push({dx,dy,mae:err/c})
  }
  const center=offsets[4]
  offsets.sort((a,b)=>a.mae-b.mae)
  const best=offsets[0]
  stats.push({file,camera,mae:center.mae,best})
 }
 let tileStats=stats.slice(start)
 console.log(file,'mean absolute RGB error', (tileStats.reduce((sum,t)=>sum+t.mae,0)/12).toFixed(2),'worst', Math.max(...tileStats.map(t=>t.mae)).toFixed(2),'offsets',tileStats.filter(t=>t.mae>t.best.mae+.01))
 fs.writeFileSync('verify.json',JSON.stringify(stats,null,2))
}
assert.equal(stats.length,432)
assert.ok(stats.every(t=>t.mae<15))
