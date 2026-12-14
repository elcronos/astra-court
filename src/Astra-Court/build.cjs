const fs=require('node:fs'),path=require('node:path')
const read=f=>fs.readFileSync(path.resolve(__dirname,f),'utf8')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const esbuild=require(deps+'/esbuild')
const parts=['ball','gallery','baskets','roof','scene'].map(name=>read('../world/'+name+'.js'))
// Keep attention on the athletes and soften the photographed seating at oblique angles.
parts[1]=parts[1].replace('  const length=[0]',`
  mat.color.setScalar(.69)
  mat.onBeforeCompile=shader=>{
    const soft=T.ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )','texture2D( map, vMapUv, 1.45 )')
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',soft)
  }
  const length=[0]`)
// Each player has a private RGBA tile set. Reuse the same geometry decoder as Astra World.
const volume=read('../world/volume.js')
 .replace('length:13','length:10').replace('k<13','k<10')
 .replace('frames:shared','frames:{value:gray}')
 .replace('float slot=surface*12.+float(c);','float slot=max(surface,0.)*12.+float(c);')
 .replace(/vec2 uv=.*?;/,'float cols=surface<0.?4.:15.;vec2 uv=(vec2(mod(slot,cols),floor(slot/cols))*vec2(160.,384.)+local)/(surface<0.?vec2(640.,1152.):vec2(2400.,3072.));')
 .replace('vec3 obs=texture2D(frames,uv).rgb;',`vec4 sampleColor=texture2D(frames,uv);
      if(sampleColor.a<.18)continue;
      float gate=smoothstep(.18,.93,sampleColor.a);
      vec3 obs=sampleColor.rgb;`)
 .replace('weighted+=score*obs;', 'score*=gate;weighted+=score*obs;')
 .replace('geom.setDrawRange(0,length)', 'geom.setDrawRange(0,length);geom.boundingSphere=null')
if(!volume.includes('score*=gate')||volume.includes('frames:shared')||volume.includes('mod(slot,16.'))throw Error('Unexpected volume.js revision')
const files=['motion/unpack.js','motion/reader.js','detail/decode.js','lens.js','cameras.js','stream.js','controls.js','viewer.js']
const result=esbuild.buildSync({stdin:{contents:[...parts,volume,...files.map(read)].join('\n'),resolveDir:__dirname},nodePaths:[deps],write:false,bundle:true,minify:true,target:'es2020',legalComments:'none'})
fs.writeFileSync(path.join(__dirname,'site/app.js'),'/*! Three.js MIT licence in three-license.txt */\n'+result.outputFiles[0].text.replace(/[ \t]+$/gm,''))
