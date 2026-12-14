const fs=require('node:fs'),path=require('node:path')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const esbuild=require(deps+'/esbuild')
const read=f=>fs.readFileSync(path.resolve(__dirname,f),'utf8')
const out=path.resolve(__dirname,'../Astra-Court/site/lab')
const parts=['ball','gallery','baskets','roof','scene'].map(name=>read('../world/'+name+'.js'))
parts[1]=parts[1].replace('  const length=[0]','  mat.color.setScalar(.73)\n  const length=[0]')
parts[4]=parts[4].replace("!reflectionPass||model.visible","!reflectionPass||(model.userData.reflect??model.visible)")
const volume=read('../world/volume.js')
 .replace('length:13','length:10').replace('k<13','k<10')
 .replace('frames:shared','coverage:{value:0},frames:{value:gray}')
 .replace('uniform float surface,usePhoto;', 'uniform float surface,usePhoto,coverage;')
 .replace('float slot=surface*12.+float(c);','float slot=max(surface,0.)*12.+float(c);')
 .replace(/vec2 uv=.*?;/,'float cols=surface<0.?4.:15.;vec2 uv=(vec2(mod(slot,cols),floor(slot/cols))*vec2(160.,384.)+local)/(surface<0.?vec2(640.,1152.):vec2(2400.,3072.));')
 .replace('vec3 obs=texture2D(frames,uv).rgb;',`vec4 sampleColor=texture2D(frames,uv);
      if(sampleColor.a<.18)continue;
      float gate=smoothstep(.18,.93,sampleColor.a);
      float support=gate*valid*smoothstep(.0,.48,face);
      hits+=support;
      best=max(best,support*smoothstep(.52,.98,angle));
      vec3 obs=sampleColor.rgb;`)
 .replace('if(usePhoto>.5&&height>-.001){','float best=0.,hits=0.,direct=0.;if(usePhoto>.5&&height>-.001){')
 .replace('weighted+=score*obs;', 'score*=gate;weighted+=score*obs;')
 .replace('float trust=smoothstep(.0001,.018,w);','float trust=smoothstep(.0001,.018,w);direct=trust;')
 .replace('// Keep recorded shading.',read('composite.glsl')+'\n    // Keep recorded shading.')
 .replace('geom.setDrawRange(0,length)', 'geom.setDrawRange(0,length);geom.boundingSphere=null')
if(!volume.includes('score*=gate')||!volume.includes('fusedSample')||volume.includes('mod(slot,16.'))throw Error('Unexpected volume.js revision')
const modules=['motion/unpack.js','motion/reader.js','detail/decode.js','lens.js','stream.js','controls.js'].map(p=>read('../Astra-Court/'+p))
const fusion=read('fusion/lookup.js').replace('__FUSION_GLSL__',()=>read('fusion/lookup.glsl'))
const all=[...parts,volume,...modules,fusion,read('cameras.js'),read('viewer.js')]
const result=esbuild.buildSync({stdin:{contents:all.join('\n'),resolveDir:__dirname},nodePaths:[deps],write:false,bundle:true,minify:true,target:'es2020',legalComments:'none'})
fs.writeFileSync(out+'/app.js','/*! Three.js MIT licence in ../three-license.txt */\n'+result.outputFiles[0].text)
fs.writeFileSync(out+'/design.css',read('design.css'))
fs.writeFileSync(out+'/index.html',read('index.html'))
