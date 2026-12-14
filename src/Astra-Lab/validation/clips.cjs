const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path')
process.chdir(__dirname)
const lens=JSON.parse(fs.readFileSync('cache/lens.json'))
const sharp=require(process.env.SHARP||'sharp')
const frames=[]
;(async()=>{
for(const {n,x,y,w,h} of lens.samples){
 const out='cache/sensor-'+n+'.png'
 if(!fs.existsSync(out))cp.execFileSync('ffmpeg',['-v','error','-ss',String(n/25),'-i','cache/view_001.mp4','-frames:v','1','-vf','crop='+[w,h,x,y].join(':'),'-pix_fmt','rgb24',out])
 frames.push(await sharp(out).resize(236,354).png().toBuffer())
 console.log(n,x,y,w,h)
}
await sharp({create:{width:716,height:1070,channels:3,background:'#000'}}).composite(frames.map((input,i)=>({input,left:i%3*240,top:Math.floor(i/3)*358}))).png().toFile('cache/crops.png')
})()
