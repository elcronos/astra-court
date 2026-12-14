// Run the actual browser skinning matrices without a WebGL context.
// All hand vertices are checked. The test cannot establish finger accuracy
// or rule out very small triangle or seam intersections between vertices.
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const Module=require('node:module'),zlib=require('node:zlib')
const modules=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const T=require(modules+'/three'),{buildSync}=require(modules+'/esbuild')
const code=buildSync({
  stdin:{contents:"export {makeAthlete} from './player.js'",resolveDir:__dirname},
  platform:'node',bundle:true,write:false,target:'es2020',external:['three']
})
const mod=new Module('grip',module)
mod.paths=[modules,...module.paths]
mod._compile(code.outputFiles[0].text,'player.cjs')
global.location={href:'https://example.org/astra-court/lab/'}
T.TextureLoader.prototype.load=function(src,done){
  const image=new T.Texture()
  done(image)
  return image
}
const mesh=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.resolve(__dirname,'../Astra-Court/site/lab/athlete.bin'))))
const packets=path.resolve(__dirname,'../Astra-Court/site/')
const poses=new Int16Array(fs.readFileSync(packets+'/lab/poses.bin').buffer)
const tracks=new Int16Array(fs.readFileSync(packets+'/data/tracks.bin').buffer)
const V=T.Vector3,names=Object.keys(mesh.parents),v=new V()
let tested=0,near=0,close=0,penetrations=0,missing=0,min=Infinity,hero
for(let k=0;k<10;k++){
  const a=mod.exports.makeAthlete({mesh,map:new T.Texture(),relief:new T.Texture()},k,new T.Scene())
  const vertices=a.body.geometry.attributes.position
  const ids=[...new Set(a.body.geometry.index.array)]
  const sets=['L','R'].map(side=>ids.flatMap(i=>{
    const key=names[mesh.bone[i*4]]
    if(!/^(hand|finger)/.test(key)||!key.endsWith(side))return []
    return [{i,digit:+key[6]||0}]
  }))
  for(let n=0;n<700;n++){
    const p=Array.from({length:17},(_,i)=>new V().fromArray(poses,((n*10+k)*17+i)*3).multiplyScalar(.001))
    const ball=new V().fromArray(tracks,63*n).multiplyScalar(.001)
    const original=p.map(q=>q.clone())
    a.update(p,ball)
    a.group.updateMatrixWorld(true);a.body.skeleton.update()
    for(let h=0;h<2;h++){
      const minima=[Infinity,Infinity,Infinity,Infinity,Infinity,Infinity]
      for(const {i,digit} of sets[h]){
        v.fromBufferAttribute(vertices,i)
        const r=a.body.applyBoneTransform(i,v).distanceTo(ball)
        minima[digit]=Math.min(minima[digit],r)
      }
      assert(minima.every(Number.isFinite),'Missing finger or nonfinite result for '+[k,n,h])
      const distance=Math.min(...minima)
      tested++
      min=Math.min(min,distance)
      if(distance<.119)penetrations++
      const d=original[9+h].distanceTo(ball)
      if(d<.345)near++
      if(d<.23){close++;if(distance>.125)missing++}
      if(k===0&&n===170&&h===0)hero=minima.slice(1).map(x=>+(1000*x).toFixed(2))
    }
  }
}
console.log({tested,near,close,penetrations,missing,minRadiusMm:+(min*1000).toFixed(2),heroDigitMinMm:hero})
assert.equal(tested,14000)
assert.equal(penetrations,0,'Hand vertex inside the 119 mm sphere')
assert.equal(missing,0,'Close tracked hand missing the ball by over 6 mm')
assert(hero.length===5&&hero.every(r=>r>=119&&r<125))
