const fs=require('node:fs'), path=require('node:path');
const src=process.cwd(), temp=__dirname, deps=require('node:path').resolve(__dirname,'../../../../node_modules'), esbuild=require(deps+'/esbuild')
const read=f=>fs.readFileSync(f,'utf8')
const {M,T}=JSON.parse(read('depth/longcourt.json'))
const stations=JSON.parse(read('depth/longposes.json')).filter((_,i)=>!(i%3)).map(p=>M.map((v,i)=>v.reduce((r,x,k)=>r+x*p.C[k],T[i])))
const {pose}=JSON.parse(read('depth/long-replay.json'))
const dummy=process.argv.includes('--dummy')
const frames=[475,170].map(n=>{
 const [,mesh,,projections,,atlas]=read('world/frames-hq/'+n+'.js').split('"')
 const data=Buffer.from(mesh,'base64')
 let end=14
 for(let j=0;j<data.readUInt16LE(12);j++){while(data[end++]&128){}end+=6}
 const sr=dummy ? '' : fs.readFileSync('/tmp/astra-sr-v1/atlas'+n+'.jpg').toString('base64')
 const hybrid=dummy ? '' : fs.readFileSync('/tmp/astra-sr-v1/hybrid'+n+'.jpg').toString('base64')
 return {n,hybrid,bytes:data.subarray(0,end).toString('base64'),params:projections.slice(0,576),photo:atlas,sr,pts:pose[n][0].map(v=>v.map(k=>k*.001))}
})
const shader = read('world/volume.js').replace('length:13','length:1').replace('k<13','k<1')
.replace('uniform float surface,usePhoto;', 'uniform float surface,usePhoto; uniform float enhanced;')
.replace('uniforms:{surface:', 'uniforms:{enhanced:{value:0},surface:')
.replace('vec3 obs=texture2D(frames,uv).rgb;', 'if(enhanced>.5)uv=(vec2(mod(slot,4.),floor(slot/4.))*vec2(160.,384.)+local)/vec2(640.,1152.);vec3 obs=texture2D(frames,uv).rgb;')
const {outputFiles}=esbuild.buildSync({stdin:{contents:shader+'\n'+read(temp+'/main.js'),resolveDir:src},bundle:true,write:false,nodePaths:[deps],minify:true,target:'es2020',legalComments:'none'})
const js='/*! '+read(deps+'/three/LICENSE')+' */\n'+outputFiles[0].text
const html=read(temp+'/index.html').replace('DATA_JSON',()=>JSON.stringify({stations,frames})).replace('SOURCE_JS',()=>js.replace(/<\/script/ig,'<\\/script'))
fs.writeFileSync(temp+(dummy?'/preview.html':'/compare-both.html'),html)
console.log('bytes',html.length)
