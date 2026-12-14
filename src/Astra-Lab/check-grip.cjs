// Run the actual browser skinning matrices without a WebGL context.
// All hand vertices are checked. The test cannot establish finger accuracy
// or rule out very small triangle or seam intersections between vertices.
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const Module=require('node:module'),zlib=require('node:zlib')
const modules=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules')
const T=require(modules+'/three'),{buildSync}=require(modules+'/esbuild')
const code=buildSync({
  stdin:{contents:"export {makeAthlete,poseAt} from './player.js'",resolveDir:__dirname},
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
const fixed=process.argv.includes('--fitted')
const packed=fixed?new Int16Array(fs.readFileSync(packets+'/lab/fitted/poses.bin').buffer):null
const report=fixed?JSON.parse(fs.readFileSync(packets+'/lab/fitted/metrics.json')):null
if(fixed){
  assert.equal(packed.length,700*10*12*3)
  const observed=fs.readFileSync(packets+'/lab/fitted/observed.bin')
  const support=fs.readFileSync(packets+'/lab/support.bin')
  assert.equal(observed.length,7000)
  for(const {slot,directFrames} of report.players){
    let direct=0
    for(let i=slot;i<observed.length;i+=10){
      if(observed[i]){assert.equal(observed[i],support[i]);direct++}
    }
    assert.equal(direct,directFrames)
  }
  assert.equal(require('node:crypto').createHash('sha256').update(packed).digest('hex'),report.sha256)
}
const joints=['arm','fore','hand','thigh','shin','ankle'].flatMap(k=>[k+'.L',k+'.R'])
const lengths=['upperArm','forearm','thigh','shin']
const pivots=[]
let short=0,whiteShort=0,maxError=0,worst=0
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
    const p=mod.exports.poseAt(poses,packed,n,k)
    const ball=new V().fromArray(tracks,63*n).multiplyScalar(.001)
    const original=p.map(q=>q.clone())
    a.update(p,ball,fixed)
    a.group.updateMatrixWorld(true);a.body.skeleton.update()
    // Read the skin's actual world transforms, independently of the input packet.
    const q=joints.map(key=>a.bones[key].getWorldPosition(new V()))
    if(k===0)pivots.push(q.map(x=>x.toArray()))
    let collapse=false
    for(const [joint,x] of q.entries()){
      assert(x.toArray().every(Number.isFinite))
      maxError=Math.max(maxError,x.distanceTo(original[joint+5])*1000)
    }
    for(const [idx,start] of [0,2,6,8].entries())for(let h=0;h<2;h++){
      const mm=q[start+h].distanceTo(q[start+2+h])*1000
      if(idx===1&&mm<100)collapse=true
      if(fixed)worst=Math.max(worst,Math.abs(mm-report.players[k].lengthsMm[lengths[idx]]))
    }
    if(collapse){short++;if(k===0)whiteShort++}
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
console.log({fixed,short,whiteShort,maxPivotChangeMm:maxError,maxSegmentErrorMm:fixed?worst:null})
if(fixed){
  assert.equal(short,0)
  assert(maxError<1e-5)
  assert(worst<2)
}else assert.equal(whiteShort,13)
if(process.env.ASTRA_PIVOTS)fs.writeFileSync(process.env.ASTRA_PIVOTS,JSON.stringify(pivots))
assert.equal(tested,14000)
assert.equal(penetrations,0,'Hand vertex inside the 119 mm sphere')
assert.equal(missing,0,'Close tracked hand missing the ball by over 6 mm')
assert(hero.length===5&&hero.every(r=>r>=119&&r<125))
