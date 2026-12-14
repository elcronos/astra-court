// Dynamic garments for the 17-point capture. The kit is fitted in world metres.
// The upper body mesh follows CV landmarks directly, including trunk twist.
// Fine cloth folds, the cuff lengths and the shoe profiles are artistic estimates.
import {courtShoes} from './shoes.js'
const {sin,cos,abs,exp,sqrt,PI,min,max}=Math
const clamp=(x,a=0,b=1)=>min(b,max(a,x)), mix=(a,b,t)=>a+(b-a)*t
const ease=t=>clamp(t)**2*(3-2*clamp(t))
const bell=x=>exp(-x*x)
const numbers=[9,2,14,6,23,19,25,20,3,51]
const texPath=name=>new URL('kit/'+name,location.href).href
// One fine weave is shared by every active garment, even if all ten
// players are in the scene together. Release it with the last kit.
const sharedNormals=new WeakMap()
function getWeave(T,loader){
 const key=T.TextureLoader
 let entry=sharedNormals.get(key)
 if(!entry){
  let ready,fail
  const promise=new Promise((resolve,reject)=>{ready=resolve;fail=reject})
  const map=loader.load(texPath('normal.png'),()=>ready(),undefined,()=>{
   sharedNormals.delete(key)
   fail(new Error('Could not load the knit surface.'))
  })
  map.anisotropy=4
  entry={promise,map,users:0}
  sharedNormals.set(key,entry)
 }
 entry.users++
 return {map:entry.map,promise:entry.promise,release(){
  if(--entry.users===0){
   if(sharedNormals.get(key)===entry)sharedNormals.delete(key)
   entry.map.dispose()
  }
 }}
}
// Use detail for the single athlete being inspected. The regular kit stays
// inexpensive for the other players and reproduces the original rig.
export function createKit(T,scene,playerIndex=0,detail=false){
 const V=T.Vector3, sub=(a,b)=>new V().subVectors(a,b), cross=(a,b)=>new V().crossVectors(a,b).normalize()
 const mid=(a,b)=>a.clone().lerp(b,.5), k=playerIndex, navy=k>=5
 const group=new T.Group()
 group.name=(navy?'Navy ':'White ')+numbers[k]+' / fitted sportswear'
 scene.add(group)
 const waiting=[], maps=new Map(), mats=new Set(),loader=new T.TextureLoader()
 function tex(file){
  if(maps.has(file))return maps.get(file)
  let res,rej
  waiting.push(new Promise((resolve,reject)=>{res=resolve;rej=reject}))
  const t=loader.load(texPath(file),()=>res(),undefined,()=>rej(new Error('Kit texture unavailable: '+file)))
  t.anisotropy=4
  t.colorSpace=T.SRGBColorSpace
  maps.set(file,t);return t
 }
 function material(name,props){
  const mat=new T.MeshStandardMaterial({name,roughness:.79,metalness:0,side:T.DoubleSide,...props})
  mats.add(mat);return mat
 }
 const weave=getWeave(T,loader),normalMap=weave.map
 waiting.push(weave.promise)
 const knit={normalMap,normalScale:new T.Vector2(.3,.3)}
 const plain=material('Piping and binding',{vertexColors:true})
 const fabric=material('Knit and compression wear',{...knit,vertexColors:true})
 const palette=new Map()
 function color(code){
  if(!palette.has(code))palette.set(code,new T.Color(code))
  return palette.get(code)
 }
 // Create an indexed patch builder. The topology and texture coordinates are
 // generated once. All poses write to the same vertex attribute buffers.
 function part(name,mat){
  const obj=new T.Mesh(new T.BufferGeometry(),mat),g=obj.geometry
  obj.name=name;obj.frustumCulled=false;obj.receiveShadow=true;obj.castShadow=true;group.add(obj)
  let xyz,uv=[],indices=[],rgb=[]
  function grid(n,m,attr,fanRows=0){
   const start=uv.length/2, at=(i,j)=>start+j*(n+1)+i
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const [u,v,c]=attr(i,j,i/n,j/m)
    uv.push(u,v)
    if(c!=null){const a=color(c);rgb.push(a.r,a.g,a.b)}
    const id=at(i,j)
    if(j<m&&i<n){
     // Mirror the diagonal where the rows fan out from the neckline.
     if(j<fanRows&&i<n/2)indices.push(id,id+n+1,id+1,id+1,id+n+1,id+n+2)
     else indices.push(id,id+n+1,id+n+2,id,id+n+2,id+1)
    }
   }
   return at
  }
  function lining(surface,tone){
   const start=uv.length/2,tex=surface.attributes.uv,ids=surface.index.array,c=color(tone)
   for(let i=0;i<tex.count;i++){
    uv.push(tex.getX(i),tex.getY(i))
    rgb.push(c.r,c.g,c.b)
   }
   for(let i=0;i<ids.length;i+=3)indices.push(start+ids[i],start+ids[i+2],start+ids[i+1])
   return start
  }
  function setup(){
   const a=new T.BufferAttribute(new Float32Array(uv.length/2*3),3)
   a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',a);xyz=a.array
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   if(rgb.length)g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   g.setIndex(indices)
   uv=indices=rgb=null
  }
  function set(id,p){
   xyz[id*3]=p.x;xyz[id*3+1]=p.y;xyz[id*3+2]=p.z
  }
  function get(id){return new V().fromArray(xyz,id*3)}
  function finish(){
   g.attributes.position.needsUpdate=true
   g.computeVertexNormals()
   g.boundingBox=null;g.boundingSphere=null
  }
  return {obj,grid,lining,setup,set,get,finish}
 }
 const base=navy?0x141f39:0xe7e9ee,midTone=navy?0x1c2544:0xc9d2de
 const trim=navy?0xba4755:0x574071, gold=navy?0xf1d9de:0xd6ad54
 // Pattern adapted from the static Astra-White9 garment. Taper to the
 // waistband and bend the shoulder seams around the upper chest.
 const [W,H,A,B]=detail?[48,50,20,14]:[24,24,10,7]
 const piping=part('Neck and arm bindings',plain)
 const panels=[1,-1].map(sign=>{
  const side=sign>0?'front':'back'
  const mat=material(side+' / screen print',{...knit,map:tex(k?k+'.webp':side+'.png')})
  if(detail){
   mat.side=T.FrontSide
   mat.vertexColors=true
   mat.normalScale=new T.Vector2(.42,.42)
  }
  const patch=part('Jersey / '+side,mat)
  const verts=[]
  const at=patch.grid(W,H,(i,j)=>{
   const d=i*2/W-1, m=min(i,W-i), s=j/A, q=.62*ease(s)+.38*s*s
   let u,t,h=0
   if(j>=A){
    const seam=Math.sign(d)*(m<=B?mix(1,1/3,m/B):(W/2-m)/(W/2-B)/3)
    u=mix(seam,d,ease((j-A)/(detail?11:6)));t=.37+.63*(j-A)/(H-A)
   }else if(m>=B){
    const a=(i-W/2)/(W/2-B)
    u=mix(sin(a*PI/2),a,q)/3
    t=mix((sign>0?.223:.056)*cos(a*PI/2)**2*(1+.62*sin(a*PI/2)**2),.37,q)
   }else{
    const w=(B-m)/B
    u=Math.sign(d)*mix(1/3,.728-.115*sin(PI*s)+.272*s**3,w)
    h=.031*w*w;t=mix(h,.37,q)
   }
   const seam=sign*u,angle=(sign>0?u:2+u)*PI/2
   const full=bell((t-.34)/.27)
   const bulge=.004*bell((t-.81)/.1)
   const x=seam*(1.235+.035*u*u-.27*u**4)*(.186+.033*full+bulge-.009*ease((t-.86)/.14))
   const y=1-t+.077*bell(t/.128)
   // Give the front binding clearance over the round deltoid. The
   // cos term tapers the extra depth to zero at the sewn side.
   const armhole=detail&&sign>0?.030*bell((abs(u)-.70)/.20)*bell((t-.26)/.13):0
   const shoulderRoom=(sign<0?.073:.017)*bell((abs(u)-.65)/.39)*bell((t-.153)/.17)+armhole
   const z=sign*cos(u*PI/2)*sqrt(max(0,1-exp(-max(0,t-h)*16)))*(.125+.025*full+bulge+shoulderRoom)
   const sag=t+.024*cos(4*angle+.7)+.021*sin(angle-.4)
   const flow=angle+.09*cos(2*angle+4*t)-.1*t+.042*sin(5*angle-3*t)
   const U=.5*u+.5
   const printU=k?(.002+.496*U+(sign<0?.5:0)):U
   const twist=ease((t-.33)/.65)
   if(!detail){
    let r=(.0027+.003*sin(angle)**2+.002*t)*(sin(11*flow+2*t)+.5*sin(17*angle-4*t)+.38*sin(15*angle+5*t))
    r+=.006*bell((sag-.81)/.15)*sin(42*sag+1.1*sin(4*angle))+.003*sin(7*angle+17*t)
    r*=ease((t-h)/.10)*ease((1.025-t)/.11)
    verts.push({x:x+r*sin(angle),z:z+r*cos(angle),y,twist})
    return [printU,y]
   }
   // Drape follows the perimeter of both panels. The tucked version of
   // the standalone jersey gathers above the waistband and becomes flat
   // underneath it. Keep the number readable across the centre of the back.
   const sa=sin(angle),ca=cos(angle),flank=sa*sa
   const gather=bell((sag-.795)/.15)
   const tension=flank*bell((t-.411)/.18)*ease((t-h)/.16)
   const pull=tension*sin(41*t+6*abs(ca)+.7*sa)
   let r=(.0014+.0035*flank+.0028*t)*(sin(11*flow+2*t)
     +.51*sin(17*angle-4*t+.55*cos(3*angle))+.32*sin(23*angle+5*t))
   r+=.0055*pull+.005*gather*sin(48*sag+1.1*sin(4*angle))
   r+=.003*bell((sag-.895)/.094)*sin(63*sag+3*sa)+.0027*sin(7*angle+17*t)*bell((t-.69)/.22)
   r*=ease((t-h)/.10)*ease((1.016-t)/.116)
   const ripple=.005*sin(3*angle+12*t)*ease((t-h)/.2)*ease((1-t)/.13)
   const hem=(.008*sin(5*angle+.7)+.005*cos(2*angle+.4)+.003*sin(13*angle))*ease((t-.64)/.36)
   // Anchor each armpit to the corresponding arm. The outer flank lifts
   // and tightens when that elbow rises, while the waistband stays fixed.
   const tuck=1-.09*ease((t-.81)/.15)
   const strap=ease((abs(u)-.235)/.31)*ease((.365-t)/.29)
   verts.push({x:(x+r*sa)*tuck,z:(z+r*ca)*tuck,y:y+ripple+hem,twist,arm:seam>0?0:1,strap,
    lift:.032*tension,drawX:-.003*pull*sa,drawZ:-.003*pull*ca})
   const shade=255-Math.round(7*tension+12*ease((t-.82)/.12)+5*clamp(-r/.011))
   // The flat print includes a hem allowance. Keep the name above the
   // shorts when the shirt is tucked, without moving the chest emblems.
   const printT=t+.085*ease((t-.27)/.55)*(1-ease((t-.82)/.18))
   return [printU,1-printT,shade*0x010101]
  },detail?A:0)
  patch.setup()
  return {patch,verts,at}
 })
 function edge(seg,getPoint){
  const index=piping.grid(seg,3,(i,j,u,v)=>[u,v,[base,trim,gold,base][j]])
  return ()=>{
   for(let i=0;i<=seg;i++){
    const [a,b]=getPoint(i),p=a[0].patch.get(a[1]),d=sub(b[0].patch.get(b[1]),p).normalize()
    const n=new V().fromBufferAttribute(a[0].patch.obj.geometry.attributes.normal,a[1])
    p.addScaledVector(n,.0019)
    for(let j=0;j<4;j++)piping.set(index(i,j),p.clone().addScaledVector(d,j*.004))
   }
  }
 }
 // Sew the doubled UV boundaries before offsetting the inner knit. Both
 // ends of each rolled binding refer to the same points on the shell.
 const edges=[]
 function sewing(){
  const [front,back]=panels,joins=[]
  const ref=(panel,i,j)=>[panel.patch.obj.geometry.attributes,panel.at(i,j)]
  const join=(i,j)=>joins.push([front.at(i,j),back.at(W-i,j)])
  for(let i=0;i<=B;i++){join(i,0);join(W-i,0)}
  for(let j=A;j<=H;j++){join(0,j);join(W,j)}
  const lining=panels.map(({patch})=>{
   const g=patch.obj.geometry
   return {attr:g.attributes,start:piping.lining(g,navy?0x141b32:0xd4d6df)}
  })
  const p=new V(),n=new V(),t=new V(),q=new V()
  edges.push(()=>{
   const a=front.patch.obj.geometry.attributes.normal,b=back.patch.obj.geometry.attributes.normal
   for(const [i,j] of joins){
    n.fromBufferAttribute(a,i).add(t.fromBufferAttribute(b,j)).normalize()
    a.setXYZ(i,n.x,n.y,n.z);b.setXYZ(j,n.x,n.y,n.z)
   }
   for(const {attr,start} of lining){
    for(let i=0;i<attr.position.count;i++){
     p.fromBufferAttribute(attr.position,i).addScaledVector(n.fromBufferAttribute(attr.normal,i),-.0012)
     piping.set(start+i,p)
    }
   }
  })
  // Profile distances are in millimetres along and above the knit.
  // Each stripe has separate colour vertices but shares its neighbours'
  // positions. All trim and lining are batched into the same draw call.
  function tape(path,profile,width=1,loop=true){
   const len=path.length,segments=loop?len:len-1
   const strips=profile.slice(1).map(([, ,shade])=>piping.grid(segments,1,(i,j,u,v)=>[u,v,shade]))
   const point=(i,v)=>{
    const [attr,id]=path[(i+len)%len]
    return v.fromBufferAttribute(attr.position,id)
   }
   edges.push(()=>{
    for(let i=0;i<=segments;i++){
     const [attr,id]=path[i%len]
     point(i,p)
     n.fromBufferAttribute(attr.normal,id)
     point(loop?i+1:min(segments,i+1),t).sub(point(loop?i-1:max(0,i-1),q))
     t.crossVectors(n,t).normalize()
     for(let j=0;j<profile.length;j++){
      const [d,z]=profile[j]
      q.copy(p).addScaledVector(t,width*d*.001).addScaledVector(n,z*.001)
      if(j>0)piping.set(strips[j-1](i,1),q)
      if(j<strips.length)piping.set(strips[j](i,0),q)
     }
    }
   })
  }
  const binding=[[4,-1.7],[0,-1.7,midTone],[-.75,.6,base],[2,1.3,base],
    [4.6,1.6,trim],[6.4,1.4,base],[8.6,1.6,gold],[11.5,1.2,base],[12,-.4,base]]
  const neck=[],hem=[]
  for(const sheet of panels){
   for(let i=W-B;i>B;i--)neck.push(ref(sheet,i,0))
   for(let i=0;i<W;i++)hem.push(ref(sheet,i,H))
   const other=sheet===front?back:front,arm=[],seam=[]
   for(let j=0;j<A;j++)arm.push(ref(sheet,0,j))
   for(let j=A;j>0;j--)arm.push(ref(other,W,j))
   for(let j=A;j<=H;j++)seam.push(ref(sheet,0,j))
   tape(arm,binding,.74)
   tape(seam,[[-1.6,-.2],[-.55,1.2,trim],[.55,1.2,base],[1.6,-.2,trim]],1,false)
  }
  tape(neck,binding)
  tape(hem,[[4,-1.6],[0,-1.6,midTone],[-.6,.4,base],[6,.9,base],[7,-.2,midTone]])
 }
 if(detail)sewing()
 else for(const panel of panels){
   const ref=(i,j)=>[panel,panel.at(i,j)]
   edges.push(edge(W-2*B,i=>[ref(B+i,0),ref(B+i,2)]))
   for(const side of [-1,1]){
    const i=side<0?0:W
    edges.push(edge(A,j=>[ref(i,j),ref(i-side,j)]))
   }
 }
 piping.setup()
 const knitwear=part('Shorts, liner, socks and sleeve',fabric)
 // Cross sections are transported down each leg and arm. This avoids
 // flattening the loose cuff when a knee bends or a player is airborne.
 function rings(n,rows,shade){
  const at=knitwear.grid(n,rows.length-1,(i,j,u,v)=>[u,1-v,shade?shade(i,j,u,v):rows[j][2]])
  const verts=Array.from({length:n+1},(_,i)=>{
   const a=2*PI*(i/n-.5);return {sa:sin(a),ca:cos(a),a}
  })
  const p=new V()
  function draw(j,center,x,z,fold,offset){
   for(let i=0;i<=n;i++){
    const {sa,ca,a}=verts[i]
    const r=fold?fold(a):0
    p.copy(center).addScaledVector(x,sa*(1+r)).addScaledVector(z,ca*(1+r))
    if(offset)offset(p,a,sa,ca,i)
    knitwear.set(at(i,j),p)
   }
  }
  draw.at=at
  return draw
 }
 const band=[
  [.083,.151,midTone],[.085,.186,midTone],[.079,.191,base],[.069,.192,base],[.065,.192,midTone],[.056,.192,base],
  [.033,.195,base],[.028,.195,midTone],[0,.203,base],[-.032,.209,base],[-.065,.217,base]
 ]
 const waist=rings(32,band)
 const lowerWaist=Array.from({length:33},()=>new V())
 const inseam=Array.from({length:9},()=>new V())
 const legs=[]
 for(let s=0;s<2;s++){
  const dir=s?-1:1
  const cloth=[
   [.14,.110,base],[.20,.115,base],[.25,.121,base],[.34,.124,base],
   [.45,.123,base],[.57,.123,base],[.61,.124,base],[.63,.125,trim],
   [.646,.125,base],[.658,.126,gold],[.671,.126,base],[.68,.125,base],[.674,.103,midTone]
  ]
  const tight=navy?0x1a1922:0xdde3ed
  const linerEnd=([1,2,3,4,5,8].includes(k))?1.23:.78
  const liner=[[.48,.106,tight],[.67,.104,tight],[.74,.099,tight],[.78,.097,tight]]
  if(linerEnd>1)liner.push([.91,.083,tight],[1,.079,tight],[1.09,.076,tight],[1.23,.077,tight],
    [1.27,.071,tight],[1.261,.045,tight])
  else liner.push([.810,.092,tight],[.839,.086,midTone],[.835,.048,midTone])
  const side=rings(24,cloth,(i,j,u)=>{
   const strip=abs(u-.5-.25*dir)
   if(strip<.026&&j<7)return navy?0x76293e:0xdad8df
   return cloth[j][2]
  })
  const inner=rings(14,liner)
  const sock=[
   [.446,.021,0xd9d9dd],[.455,.053,0xe9e9eb],[.439,.054,0xf2f2f3],[.412,.053,0xe7e8df],[.349,.051,0xf3f2ee],
   [.27,.046,0xededea],[.18,.041,0xecece9],[.142,.042,0xc0c1bd],[.125,.044,0xeeeeed],
   [.095,.046,0xebebe4],[.025,.045,0xe8e8e0],[-.06,.044,0xdfdcd3],[-.116,.037,0xd1d0ca]
  ]
  const stockings=rings(16,sock,(i,j,u)=>j>=3&&j<=5&&abs(abs(u-.5)-.25)<.075&&
     (j>3||abs(abs(u-.5)-.25)>.02)?0x323142:sock[j][2])
  legs.push({dir,cloth,side,liner,inner,sock,stockings})
 }
 const cuff=k===0?0:k===1?1:null
 const sleeve=[
  [.295,.034,0xd1d3db],[.284,.065,0xced5e3],[.31,.066,0xf0f1f5],[.355,.067,0xe7e8ee],[.45,.066,0xdfe3ec],
  [.62,.061,0xe5e7ed],[.82,.055,0xe9e9ed],[.94,.054,0xdbe0e9],[1,.055,0xdfe1eb],
  [1.09,.055,0xdfdfeb],[1.21,.054,0xd9dfea],[1.37,.051,0xdde2e9],[1.62,.043,0xe4e7eb],
  [1.81,.036,0xf3f4f5],[1.90,.034,0xdbe1ef],[1.93,.034,0xe8e8ee],[1.95,.033,0xc8d1df],[1.938,.016,0xc2c9d3]
 ]
 const arm=cuff!=null?rings(16,sleeve):null
 knitwear.setup()
 const shoes=courtShoes(T,group,k,material,normalMap)
 let disposed=false
 const previous=new Float64Array(51).fill(NaN)
 function update(pose,ball,forward){
  let changed=false
  for(let i=5;i<=16;i++){
   const p=pose[i],j=3*i
   if(p.x!==previous[j]||p.y!==previous[j+1]||p.z!==previous[j+2]){
    p.toArray(previous,j);changed=true
   }
  }
  if(!changed)return
  const p=pose, shoulder=mid(p[5],p[6]),hip=mid(p[11],p[12])
  const up=sub(shoulder,hip).normalize(), left=sub(p[5],p[6]).normalize()
  const front=cross(left,up), x=cross(up,front)
  const pelvis=cross(sub(p[11],p[12]),up)
  if(pelvis.dot(front)<.05)pelvis.lerp(front,.7).normalize()
  const width=clamp(p[5].distanceTo(p[6])/.418,.93,1.1)
  const scale=clamp(shoulder.distanceTo(hip)/.515,.91,1.16)
  const top=shoulder.clone().addScaledVector(up,.067*scale)
  const bottom=hip.clone().addScaledVector(up,.019)
  const delta=sub(p[11],p[12]).normalize()
  const hipX=cross(up,pelvis)
  const lift=detail?[0,1].map(i=>ease((sub(p[7+i],p[5+i]).normalize().dot(up)+.70)/1.40)):null
  // The orthogonal torso basis loses the height difference between the
  // shoulders. Restore it at each strap and let it fade into the chest.
  const slope=detail?.80*clamp(left.dot(up),-.28,.28):0
  for(const {patch,verts} of panels){
   const point=new V()
   for(let i=0;i<verts.length;i++){
    const v=verts[i],a=v.twist,w=detail?lift[v.arm]:0
    const dx=(detail?v.x+w*v.drawX:v.x)*width,dz=(detail?v.z+w*v.drawZ:v.z)*width
    point.copy(bottom).lerp(top,detail?v.y+w*v.lift:v.y)
     .addScaledVector(x,dx*(1-a)).addScaledVector(front,dz*(1-a))
     .addScaledVector(hipX,dx*a).addScaledVector(pelvis,dz*a)
    if(detail)point.addScaledVector(up,v.strap*(.004+slope*dx-.010*w))
    patch.set(i,point)
   }
   patch.finish()
  }
  for(const draw of edges)draw()
  piping.finish()
  const towardGround=mid(p[13],p[14]).sub(hip).normalize()
  for(let j=0;j<band.length;j++){
   const [e,r]=band[j],a=ease((.05-e)/.15)
   const center=hip.clone().addScaledVector(up,max(0,e)).addScaledVector(towardGround,max(0,-e))
   const taper=j===0?.75:1
   waist(j,center,hipX.clone().multiplyScalar(r*width),pelvis.clone().multiplyScalar((.139+.008*a)*width*taper),
      v=>.009*sin(v*10)+.009*cos(9*v+.3*j),
      j===band.length-1?(v,q,sa,ca,i)=>lowerWaist[i].copy(v):null)
  }
  // Join the waist to both legs continuously. Eight shared vertices run
  // beneath the body, closing the gap without an overlapping centre panel.
  for(let i=0;i<=8;i++){
   inseam[i].copy(lowerWaist[0]).lerp(lowerWaist[16],i/8)
    .addScaledVector(towardGround,.055*sin(PI*i/8))
  }
  for(let s=0;s<2;s++){
   const {dir,cloth,side,liner,inner,sock,stockings}=legs[s]
   const a=p[11+s],b=p[13+s],c=p[15+s],axis=sub(a,b).normalize(),shin=sub(b,c).normalize()
   const sideZ=cross(hipX,axis),sideX=cross(axis,sideZ)
   const footFwd=shoes[s].pose(a,b,c,pelvis,forward,width)
   const footX=cross(shin,footFwd),footZ=cross(footX,shin)
   // The gastrocnemius is posterior to the knee–ankle line. Follow the
   // body solver's shin roll, independently of the turned-out toe.
   const calfZ=cross(x,shin),calfX=cross(shin,calfZ)
   for(let j=0;j<cloth.length;j++){
    const [t,r]=cloth[j],h=ease((t+.12)/.52)
    const origin=a.clone().lerp(b,t).addScaledVector(delta,.010*dir*h)
    const xx=hipX.clone().lerp(sideX,h).normalize().multiplyScalar(r*width)
    const zz=pelvis.clone().lerp(sideZ,h).normalize().multiplyScalar((r+.018*(1-h))*width)
    side(j,origin,xx,zz,q=>.043*sin(7*q+dir*t*2.6)+.02*sin(9*q-dir*t*7),
       (v,q,sa,ca,i)=>{
         v.addScaledVector(axis,.008*sin(q*3+t*3.2)+.013*h*abs(sa)**3)
         const edge=((dir>0?i:24-i)+14)%24
         const seam=edge<=16?lowerWaist[16+dir*edge]:inseam[edge-16]
         const blend=[0,.33,.68,.94][j]??1
         v.lerp(seam,1-blend)
       })
   }
   for(let j=0;j<liner.length;j++){
    const [t,radius]=liner[j],h=ease((t-.78)/.43)
    // Keep the final exposed thigh vertices beneath the tight liner.
    const r=detail?radius+.004*bell((t-.766)/.125):radius
    const origin=t<1?a.clone().lerp(b,t):b.clone().lerp(c,t-1)
    if(t>=1)origin.addScaledVector(calfZ,-.029*ease((t-.97)/.23)).addScaledVector(calfX,.011*dir*ease((t-.94)/.26))
    inner(j,origin,sideX.clone().lerp(footX,h).normalize().multiplyScalar(r*width),
      sideZ.clone().lerp(footZ,h).normalize().multiplyScalar(r*width))
   }
   for(let j=0;j<sock.length;j++){
    const [t,r]=sock[j]
    const rise=ease((t-.045)/.375)
    const origin=c.clone().lerp(b,t).addScaledVector(calfZ,-.021*rise).addScaledVector(calfX,.009*dir*rise)
    stockings(j,origin,footX.clone().multiplyScalar(r),footZ.clone().multiplyScalar(r+.002*rise))
   }
  }
  if(arm){
   const a=p[5+cuff],b=p[7+cuff],c=p[9+cuff]
   const u=sub(a,b).normalize(),v=sub(b,c).normalize()
   const basis=abs(u.dot(x))>.92?front:x
   const x0=cross(u,cross(basis,u))
   const x1=x0.clone().applyQuaternion(new T.Quaternion().setFromUnitVectors(u,v))
   for(let j=0;j<sleeve.length;j++){
    const [t,r]=sleeve[j],w=ease((t-.67)/.66)
    const axis=u.clone().lerp(v,w).normalize(),bx=x0.clone().lerp(x1,w).normalize(),bz=cross(bx,axis)
    const origin=t<1?a.clone().lerp(b,t):b.clone().lerp(c,t-1)
    arm(j,origin,bx.multiplyScalar(r*width),bz.multiplyScalar(r*width),
      q=>.013*sin(4*q+t*3)+.012*cos(7*q+5*t))
   }
  }
  knitwear.finish()
  // Both legs share a true sewn boundary with the pelvis. Average the normals
  // across duplicated UVs to prevent the seam reading as a separate belt.
  const normals=knitwear.obj.geometry.attributes.normal
  const tie=(i,j)=>{
   const avg=new V().fromBufferAttribute(normals,i).add(new V().fromBufferAttribute(normals,j)).normalize()
   normals.setXYZ(i,avg.x,avg.y,avg.z);normals.setXYZ(j,avg.x,avg.y,avg.z)
  }
  for(const {dir,side,cloth} of legs){
   for(let i=0;i<=24;i++){
    const edge=((dir>0?i:24-i)+14)%24
    if(edge<=16)tie(waist.at(16+dir*edge,band.length-1),side.at(i,0))
   }
   for(let j=0;j<cloth.length;j++)tie(side.at(0,j),side.at(24,j))
  }
 }
 function dispose(){
  if(disposed)return
  disposed=true
  weave.release()
  group.removeFromParent()
  group.traverse(o=>o.geometry?.dispose())
  for(const t of maps.values())t.dispose()
  for(const m of mats)m.dispose()
 }
 return {group,update,ready:Promise.all(waiting),dispose}
}
