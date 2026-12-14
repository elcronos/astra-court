const T=require('three'), assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {createKit}=require('./uniform.js')
const replay=require('../../depth/long-replay.json')
global.location={href:'https://example.org/astra-court/lab/'}
class LocalLoader{
 load(src,res,progress,rej){
  const file=path.join(__dirname,'../../Astra-Court/site/lab/kit',path.basename(src))
  if(!fs.existsSync(file))rej(new Error('Missing '+file))
  else res()
  return new T.Texture()
 }
}
async function test(){
 const scene=new T.Scene()
 const kits=Array.from({length:10},(_,k)=>createKit({...T,TextureLoader:LocalLoader},scene,k))
 await Promise.all(kits.map(kit=>kit.ready))
 const weave=new Set()
 for(const kit of kits)for(const part of kit.group.children){
  if(part.material.normalMap)weave.add(part.material.normalMap)
 }
 assert.equal(weave.size,1)
 let releases=0
 ;[...weave][0].addEventListener('dispose',()=>releases++)
 for(const kit of kits){
  assert.equal(releases,0)
  kit.dispose()
  kit.dispose()
 }
 assert.equal(releases,1)
 assert.equal(scene.children.length,0)
 const short=process.argv.includes('--short')
 const dups={},maxEdges={}
 let elapsed=0,checked=0
 for(let k=0;k<10;k++){
  const kit=createKit({...T,TextureLoader:LocalLoader},scene,k)
  await kit.ready
  const mesh=kit.group.children
  const tris=mesh.reduce((acc,m)=>acc+m.geometry.index.count/3,0)
  assert(mesh.length<=12)
  assert(tris<=10000)
  if(k===0||k===8)console.log('player',k,'tris',tris,'draws',mesh.length)
  for(let n=0;n<700;n++){
   if(short&&n!==170&&n!==475)continue
   const pose=replay.pose[n][k].map(v=>new T.Vector3(...v).multiplyScalar(.001))
   const f=new T.Vector3(...replay.ball[n])
   const start=performance.now()
   kit.update(pose,f,new T.Vector3(0,0,1))
   elapsed+=performance.now()-start;checked++
   const version=mesh[0].geometry.attributes.position.version
   kit.update(pose,f,new T.Vector3(0,0,1))
   assert.equal(mesh[0].geometry.attributes.position.version,version)
   for(const m of mesh){
    const g=m.geometry,a=g.attributes.position,ids=g.index.array
    const x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3()
    for(const attr of Object.values(g.attributes))assert.equal(attr.count,a.count)
    for(let i=0;i<ids.length;i+=3){
      x.fromBufferAttribute(a,ids[i]);y.fromBufferAttribute(a,ids[i+1]);z.fromBufferAttribute(a,ids[i+2])
      y.sub(x);z.sub(x)
      const len=Math.max(y.lengthSq(),z.lengthSq(),y.distanceToSquared(z))
      const area=y.cross(z).lengthSq()
      if(!Number.isFinite(area))throw Error('Invalid vertex '+[n,k,m.name,i])
      if(area<1e-18)dups[m.name]=(dups[m.name]||0)+1
      if(!maxEdges[m.name]||maxEdges[m.name].length<Math.sqrt(len))maxEdges[m.name]={length:Math.sqrt(len),k,n,i}
    }
    if(m.name.includes('shoe')){
     m.updateMatrixWorld(true)
     const minY=new T.Box3().setFromObject(m,true).min.y
     if(minY<-.003)throw Error('Sole intersects floor '+[k,n,minY])
    }
   }
  }
  kit.dispose()
  assert.equal(scene.children.length,0)
 }
 assert.deepEqual(dups,{})
 assert.equal(checked,short?20:7000)
 console.log({checked,ms:elapsed/checked,dups,maxEdges})
}
test().catch(e=>{console.error(e);process.exitCode=1})
