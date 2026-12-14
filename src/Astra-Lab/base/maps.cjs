// Pack only UV charts that are visible outside the uniform.
const sharp=require('sharp'),fs=require('fs'),z=require('zlib')
process.chdir(__dirname)
const out='../../Astra-Court/site/lab/',size=1024
const {uv,index}=JSON.parse(z.gunzipSync(fs.readFileSync(out+'athlete.bin')))
let d=''
for(let i=0;i<index.length;i++){
 const t=index[i]*2
 d+=(i%3?'L':'M')+(uv[t]*size).toFixed(2)+' '+((1-uv[t+1])*size).toFixed(2)+(i%3===2?'Z':'')
}
const input=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><path d="'+d+'" fill="white" stroke="white" stroke-width="8" stroke-linejoin="round"/></svg>')
;(async()=>{
 const mask=await sharp(input).png().toBuffer()
 for(const file of ['diffuse','relief']){
 const background=file==='diffuse'?'#956b52':'#8080ff'
 const atlas=await sharp(file+'.png').resize(size).ensureAlpha().composite([{input:mask,blend:'dest-in'}]).png().toBuffer()
 console.log(await sharp(atlas).flatten({background}).webp({quality:92}).toFile(out+file+'.webp'))
 }
})()
