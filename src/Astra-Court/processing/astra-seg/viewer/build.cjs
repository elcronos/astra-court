const fs=require('node:fs'),path=require('node:path')
const dir=__dirname, seg=path.dirname(dir), deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../../../node_modules'), esbuild=require(deps+'/esbuild')
const read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64')
const {M,T}=JSON.parse(read('depth/longcourt.json'))
const stations=JSON.parse(read('depth/longposes.json')).filter((_,i)=>!(i%3)).map(p=>M.map((v,i)=>v.reduce((r,x,k)=>r+x*p.C[k],T[i])))
const {pose}=JSON.parse(read('depth/long-replay.json'))
const frames=[475,170].map(n=>{
 const [,mesh,,projections]=read('world/frames-hq/'+n+'.js').split('"')
 const data=Buffer.from(mesh,'base64')
 let end=14
 for(let j=0;j<data.readUInt16LE(12);j++){while(data[end++]&128){}end+=6}
 const sr=b64('/tmp/astra-sr-v1/atlas'+n+'.jpg'), hybrid=b64('/tmp/astra-sr-v1/hybrid'+n+'.jpg')
 return {n,hybrid,bytes:data.subarray(0,end).toString('base64'),params:projections.slice(0,576),sr,pts:pose[n][0].map(v=>v.map(k=>k*.001)),refined:b64('/tmp/astra-mask-geo/'+n+'.bin'),guard:b64(seg+'/guard'+n+'.png'),alpha:b64(seg+'/alpha'+n+'.png')}
})
const shader=read('world/volume.js').replace('length:13','length:1').replace('k<13','k<1')
.replace('uniform float surface,usePhoto;', 'uniform float surface,usePhoto,segmented;uniform sampler2D guard;')
.replace('uniforms:{surface:', 'uniforms:{guard:{value:gray},segmented:{value:0},surface:')
.replace(/vec2 uv=.*?;/,'vec2 uv=(vec2(mod(slot,4.),floor(slot/4.))*vec2(160.,384.)+local)/vec2(640.,1152.);')
.replace('vec3 obs=texture2D(frames,uv).rgb;',`
      float gate=1.;
      if(segmented>.5){
       float certainty=texture2D(guard,uv).r;
       if(certainty<.18)continue;
       gate=smoothstep(.18,.93,certainty);
      }
      vec3 obs=texture2D(frames,uv).rgb;`)
.replace('weighted+=score*obs;', 'score*=gate;weighted+=score*obs;')
if(!shader.includes('score*=gate')||!shader.includes('texture2D(guard'))throw Error('Failed to create mask-aware material')
const {outputFiles}=esbuild.buildSync({stdin:{contents:shader+'\n'+read(dir+'/main.js'),resolveDir:process.cwd()},bundle:true,write:false,nodePaths:[deps],minify:true,target:'es2020',legalComments:'none'})
const js='/*! '+read(deps+'/three/LICENSE')+' */\n'+outputFiles[0].text
const html=read(dir+'/index.html').replace('DATA_JSON',()=>JSON.stringify({stations,frames})).replace('SOURCE_JS',()=>js.replace(/<\/script/ig,'<\\/script'))
fs.writeFileSync(dir+'/compare.html',html)
console.log('bytes',html.length)
