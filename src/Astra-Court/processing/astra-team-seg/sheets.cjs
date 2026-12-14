const fs=require('fs'), cp=require('child_process')
for(const n of [170,475]){
 const src=fs.readFileSync(n+'.rgb'),out=Buffer.alloc(src.length)
 for(let k=0;k<9;k++)for(let j=0;j<12;j++)for(let y=0;y<384;y++){
   const s=(j*384*9+y*9+k)*160*3
   const t=((k*12+j)*384+y)*160*3
   src.copy(out,t,s,s+160*3)
 }
 fs.writeFileSync(n+'.ordered',out)
 if(!fs.existsSync(n+'.msk'))continue
 cp.execFileSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-s','160x384','-i',n+'.ordered','-f','rawvideo','-pixel_format','gray','-s','160x384','-i',n+'.msk','-filter_complex','[0:v][1:v]alphamerge[ply];color=0x253440:s=160x384[bg];[bg][ply]overlay=shortest=1:format=rgb,tile=12x9,scale=1200:2160','-frames:v','1',n+'-masked.jpg'])
 cp.execFileSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-s','160x384','-i',n+'.ordered','-vf','tile=12x9,scale=960:1728','-frames:v','1',n+'-orig.jpg'])
}
