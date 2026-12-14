const fs=require('node:fs')
const {pose,ball,numbers}=require('../depth/long-replay.json')
const tracks=new Int16Array(700*63)
for(let n=0;n<700;n++){
 const start=63*n
 tracks.set(ball[n].map(v=>Math.round(v*1000)),start)
 for(let k=0;k<10;k++){
   const player=pose[n][k]
   for(const [i,a,b] of [[0,3,4],[3,11,12]]){
     const xyz=player[a].map((v,j)=>Math.round((v+player[b][j])/2))
     if(xyz.some(v=>!Number.isFinite(v)||v>=32767||v<=-32768))throw Error('Bad track')
     tracks.set(xyz,start+3+6*k+i)
   }
 }
}
fs.writeFileSync(__dirname+'/site/data/tracks.bin',Buffer.from(tracks.buffer))
