// Inspect the focused kit on the exact millimetre-quantised Fitted poses.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const T=require('three'),{createKit}=require('./uniform.js')
const replay=require('../../depth/long-replay.json')
const lab=path.resolve(__dirname,'../../../lab')
const poses=fs.readFileSync(path.join(lab,'fitted/poses.bin'))
assert.equal(poses.length,700*10*12*3*2)
global.location={href:'https://example.org/astra-court/lab/'}
class LocalLoader{
 load(src,done){
  const name=path.basename(src)
  assert(fs.statSync(path.join(lab,'kit',name)).size>0)
  const texture=new T.Texture()
  texture.name=name
  done(texture)
  return texture
 }
}

const W=48,H=50,A=20,B=14
const at=(i,j)=>i+(W+1)*j
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
let maxGap=0,maxEdge=0,maxTris=0,minTris=Infinity,elapsed=0,count=0
function inspect(kit,k,n){
 const [trim,front,back]=kit.group.children
 const f=front.geometry.attributes,r=back.geometry.attributes
 const checkSeam=(i,j)=>{
  const left=at(i,j),right=at(W-i,j)
  a.fromBufferAttribute(f.position,left)
  b.fromBufferAttribute(r.position,right)
  maxGap=Math.max(maxGap,a.distanceTo(b))
  a.fromBufferAttribute(f.normal,left)
  b.fromBufferAttribute(r.normal,right)
  assert(a.distanceToSquared(b)<1e-10,'Discontinuous shoulder or side normal')
 }
 for(let i=0;i<=B;i++){checkSeam(i,0);checkSeam(W-i,0)}
 for(let j=A;j<=H;j++){checkSeam(0,j);checkSeam(W,j)}
 for(const [side,attr] of [f,r].entries()){
  const liner=trim.geometry.attributes.position
  for(let i=0;i<attr.position.count;i++){
   a.fromBufferAttribute(attr.position,i)
   b.fromBufferAttribute(liner,side*attr.position.count+i)
   c.fromBufferAttribute(attr.normal,i)
   const d=a.sub(b).dot(c)
   if(Math.abs(d-.0012)>.000005)throw Error('Bad lining offset '+[k,n,side,i,d])
  }
 }
 for(const mesh of [trim,front,back]){
  const {index,attributes}=mesh.geometry,pos=attributes.position,ids=index.array
  for(let i=0;i<ids.length;i+=3){
   a.fromBufferAttribute(pos,ids[i])
   b.fromBufferAttribute(pos,ids[i+1]).sub(a)
   c.fromBufferAttribute(pos,ids[i+2]).sub(a)
   maxEdge=Math.max(maxEdge,b.lengthSq(),c.lengthSq(),b.distanceToSquared(c))
   if(!(b.cross(c).lengthSq()>1e-18))throw Error('Degenerate or invalid triangle '+[k,n,mesh.name,i])
  }
 }
}

async function run(){
 const scene=new T.Scene(),engine={...T,TextureLoader:LocalLoader}
 const short=process.argv.includes('--short')
 for(let k=0;k<10;k++){
  const kit=createKit(engine,scene,k,true)
  await kit.ready
  const parts=kit.group.children,tris=parts.reduce((sum,m)=>sum+m.geometry.index.count/3,0)
  maxTris=Math.max(tris,maxTris);minTris=Math.min(tris,minTris)
  assert.equal(parts.length,6)
  assert(tris<28000)
  for(const [side,m] of parts.slice(1,3).entries()){
   const {uv}=m.geometry.attributes
   assert.equal(uv.count,(W+1)*(H+1))
   assert.equal(m.material.side,T.FrontSide)
   assert.equal(m.material.map.name,k?k+'.webp':side?'back.png':'front.png')
   for(let j=0;j<=H;j++)for(let i=1;i<=W;i++){
    const u=uv.getX(at(i,j))
    assert(u>uv.getX(at(i-1,j)),'Reversed print')
    if(k)assert(side?u>.5:u<.5,'Cross-panel bleed')
   }
  }
  for(let n=0;n<700;n++){
   if(short&&![0,170,367,475,667,699].includes(n))continue
   const pose=replay.pose[n][k].map((v,i)=>{
    const offset=((n*10+k)*12+i-5)*6
    const xyz=i<5?v:[0,2,4].map(d=>poses.readInt16LE(offset+d))
    return new T.Vector3(...xyz).multiplyScalar(.001)
   })
   const ball=new T.Vector3(...replay.ball[n]),forward=new T.Vector3(0,0,1)
   const start=performance.now()
   kit.update(pose,ball,forward)
   elapsed+=performance.now()-start
   const version=parts[1].geometry.attributes.position.version
   kit.update(pose,ball,forward)
   assert.equal(parts[1].geometry.attributes.position.version,version)
   inspect(kit,k,n);count++
  }
  kit.dispose()
  assert.equal(scene.children.length,0)
 }
 assert.equal(count,short?60:7000)
 assert(maxGap<.000005,'Open seam')
 assert(Math.sqrt(maxEdge)<.06,'Excessive jersey edge length')
 console.log({count,minTris,maxTris,draws:6,maxGapMM:1000*maxGap,
   maxJerseyEdgeMM:1000*Math.sqrt(maxEdge),meanKitUpdateMs:elapsed/count})
}
run().catch(e=>{console.error(e);process.exitCode=1})
