const {buildSync}=require('esbuild'),fs=require('fs'),path=require('path'),zlib=require('zlib'),T=require('three'),Module=require('module')
const lam=path.resolve(__dirname,'../')
const out=buildSync({stdin:{contents:"export {makeAthlete} from './player.js'",resolveDir:lam},external:['three'],platform:'node',target:'es2020',bundle:true,write:false})
const mod=new Module('body',module)
mod._compile(out.outputFiles[0].text,'body.cjs')
global.location={href:'http://local/lab/'}
T.TextureLoader.prototype.load=function(s,done){const t=new T.Texture();done(t);return t}
const mesh=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.resolve(lam,'../Astra-Court/site/lab/athlete.bin'))))
const replay=require('../../depth/long-replay.json')
const k=+(process.argv[2]||0),n=+(process.argv[3]||170)
const V=T.Vector3,mid=(a,b)=>a.clone().lerp(b,.5),sub=(a,b)=>a.clone().sub(b)
const a=mod.exports.makeAthlete({mesh,map:new T.Texture(),relief:new T.Texture()},k,new T.Scene())
const p=replay.pose[n][k].map(v=>new V(...v).multiplyScalar(.001))
a.update(p,new V(...replay.ball[n]))
a.group.updateMatrixWorld(true);a.body.skeleton.update()
const h=mid(p[11],p[12]),s=mid(p[5],p[6]),x=sub(p[5],p[6]).normalize(),up=sub(s,h).normalize(),z=x.clone().cross(up).normalize()
const hist={},verts=a.body.geometry.attributes.position,active=new Set(a.body.geometry.index.array)
for(const i of active){
 const point=new V().fromBufferAttribute(verts,i)
 const world=a.body.applyBoneTransform(i,point.clone())
 const key=Object.keys(mesh.parents)[mesh.bone[i*4]],bone=key.split('.')[0],side=key.endsWith('.R')?1:0
 const boneIndex={arm:5,fore:7,thigh:11,shin:13}[bone]
 if(boneIndex){
  const j=boneIndex+side
  const line=new T.Line3(p[j],p[j+2])
  const t=line.closestPointToPointParameter(world,false)
  const d=line.at(t,new V()).distanceTo(world)
  const order=key+' '+(Math.floor(t*10))
  if(!hist[order])hist[order]=[]
  hist[order].push(d*1000)
 }else if(['chest','spine','collar'].includes(bone)){
  const center=sub(world,s),a=center.dot(x),b=center.dot(z),t=center.dot(up)
  if(Math.abs(a)>.173)continue
  const key='body '+Math.floor(-t*20)
  ;(hist[key]||(hist[key]=[])).push(Math.hypot(a*.65,b)*1000)
 }
}
for(const key of Object.keys(hist).sort()){
 const x=hist[key].sort((a,b)=>a-b)
 console.log(key,x.length,Math.round(x[0]),Math.round(x[Math.round(x.length*.5-.5)]),Math.round(x[x.length-1]))
}
