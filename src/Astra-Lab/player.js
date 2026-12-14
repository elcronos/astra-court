// Retargeting from the 17 triangulated landmarks. The palm, fingers and
// axial twist are inferred. Recording coordinates are metres and +Y is up.
import * as T from 'three'
import {prepareGrip,fitGrip} from './grip.js'
import {players as shapes} from '../../lab/fitted/metrics.json'
import {createKit} from './kit/uniform.js'
const V=T.Vector3, M=T.Matrix4, Q=T.Quaternion, clamp=T.MathUtils.clamp
const Y=new V(0,1,0),Z=new V(0,0,1)
const mid=(a,b)=>a.clone().lerp(b,.5)
const delta=(a,b)=>a.clone().sub(b)
function unit(a,f=Z){return a.lengthSq()>1e-9?a.normalize():f.clone()}
function frame(axis,up){
 const x=unit(axis.clone()),z=unit(x.clone().cross(up))
 return new M().makeBasis(x,unit(z.clone().cross(x)),z)
}
const transform=(at,basis,origin)=>new M().makeTranslation(...at.toArray()).multiply(basis).multiply(new M().makeTranslation(-origin.x,-origin.y,-origin.z))
function align(a,b,c,d,roll,roll2,radius=1){
 const from=delta(b,a),to=delta(d,c)
 const f=frame(from,roll),t=frame(to,roll2)
 t.scale(new V(clamp(to.length()/Math.max(.01,from.length()),.38,1.66),radius,radius))
 return transform(c,t.multiply(f.transpose()),a)
}
export async function playerData(){
 const load=async f=>{
  const r=await fetch(new URL(f,location.href))
  if(!r.ok)throw new Error(f+' HTTP '+r.status)
  return r
 }
 const loader=new T.TextureLoader()
 const [buf,sup,mesh,map,relief]=await Promise.all([
  load('poses.bin').then(x=>x.arrayBuffer()),load('support.bin').then(x=>x.arrayBuffer()),
  load('athlete.bin').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()),
  loader.loadAsync(new URL('diffuse.webp',location.href).href),loader.loadAsync(new URL('relief.webp',location.href).href)])
 map.colorSpace=T.SRGBColorSpace
 const poses=new Int16Array(buf),support=new Uint8Array(sup)
 let fitted, observed, pending
 // The pose and observation packets are fetched only on a visit to Fitted.
 function loadFit(){
   if(!pending)pending=Promise.all(['poses','observed'].map(name=>
     load('fitted/'+name+'.bin').then(r=>r.arrayBuffer())
   )).then(([bytes,counts])=>{
     const views=new Uint8Array(counts)
     if(bytes.byteLength!==700*10*12*3*2||views.length!==7000||views.some(n=>n>12))
       throw Error('Invalid fitted pose packet')
     const team=new Int16Array(bytes)
     // Catch stale, zero-filled or incorrectly ordered data even if the
     // response length matches. Quantised limb lengths stay within 2 mm.
     for(let slot=0;slot<views.length;slot++){
       const len=shapes[slot%10].lengthsMm
       for(const j of [0,1,2,3,6,7,8,9]){
         const i=slot*36+j*3
         const mm=Math.hypot(team[i]-team[i+6],team[i+1]-team[i+7],team[i+2]-team[i+8])
         const target=j<2?len.upperArm:j<4?len.forearm:j<8?len.thigh:len.shin
         if(Math.abs(mm-target)>2)throw Error('Inconsistent fitted pose at '+slot)
       }
     }
     observed=views
     fitted=team
   }).catch(e=>{pending=null;throw e})
   return pending
 }
 const pose=(n,k,useFit=false)=>poseAt(poses,useFit?fitted:null,n,k)
 return {pose,support,mesh,map,relief,loadFit,observations:(n,k)=>observed[n*10+k],get fitReady(){return !!fitted}}
}
// Keep the original five head observations for the gaze estimate.
export function poseAt(poses,fit,n,k){
 const slot=n*10+k
 return Array.from({length:17},(_,i)=>{
   const body=fit&&i>=5
   return new V().fromArray(body?fit:poses,3*(body?slot*12+i-5:slot*17+i)).multiplyScalar(.001)
 })
}
function makeSkin(data,k){
 prepareGrip(data.mesh)
 const {mesh:g,map,relief}=data
 const geom=new T.BufferGeometry(),attr=(name,src,n,Type=T.Float32BufferAttribute)=>geom.setAttribute(name,new Type(src,n))
 attr('position',g.xyz,3);attr('normal',g.normals,3);attr('uv',g.uv,2)
 attr('skinIndex',g.bone,4,T.Uint16BufferAttribute);attr('skinWeight',g.weights,4)
 const ids=[],hair=[],keys=Object.keys(g.parents)
 const rgb=[],V0=geom.attributes.position,N=geom.attributes.normal
 const beard=k===0||k===9
 const hairLength=[.008,.017,.007,.016,.01,.013,.009,.005,.019,.005][k]
 const hairAt=[]
 const mask=Array(V0.count).fill(false)
 const joint=key=>new V(...g.origins[key])
 for(let i=0;i<V0.count;i++){
   const x=V0.getX(i),ax=Math.abs(x),y=V0.getY(i),z=V0.getZ(i)
   const main=keys[g.bone[4*i]],side=x>=0?'.L':'.R'
   const hash=(.5+.5*Math.sin(x*1254+y*879+z*1253))
   // Exterior scalp over the shared head surface, with receding temples,
   // closely cropped sides, and a trimmed beard along the chin.
   const hairline=1.656+.117*clamp((z-.003)/.129,0,1)
   const temple=1.68+.089*clamp((z-.074)/.046,0,1)
   const ear=ax>.074&&z>.028&&z<.095&&y<1.736
   const scalp=y>1.64&&y>Math.min(hairline,temple+.03)+.003*hash&&!ear
   const jaw=beard&&ax<.08&&z>.069&&y>1.567&&y<1.624+.038*clamp(ax/.06,0,1)+.08*clamp((.112-z)/.045,0,1)&&!ear
   const lip=y>1.624&&y<1.647&&ax<.030&&z>.145
   const stache=beard&&y>1.641&&y<1.66-ax*.20&&ax<.038&&z>.144
   const isHair=scalp||(jaw&&!lip)||stache
   let f=isHair?.05:1
   const brow=z>.132&&ax>.011&&ax<.057&&Math.abs(y-1.741+Math.pow(ax-.032,2)*13)<.004
   if(brow)f=.18
   if(y<1.352&&ax<.2&&y>1)f*=.76
   rgb.push(f,f,f)
   const h=scalp?hairLength*(.7+hash*.38):jaw?.012*(.55+.5*hash):.002
   hairAt.push(isHair)
   if(isHair){
     V0.setXYZ(i,x+h*N.getX(i),y+h*N.getY(i),z+h*N.getZ(i))
   }
   // Keep skin underneath the fitted sleeve, sock and collar.
   const q=new V(x,y,z)
   if((k===0&&side==='.L')||(k===1&&side==='.R')){
     const arm=joint('arm'+side),fore=joint('fore'+side),wrist=joint('hand'+side)
     const upper=new T.Line3(arm,fore),lower=new T.Line3(fore,wrist)
     if((main.startsWith('arm.')&&upper.closestPointToPointParameter(q,true)>.32)||
        (main.startsWith('fore.')&&lower.closestPointToPointParameter(q,true)<.94))mask[i]=true
   }
   if(y<.262)mask[i]=true
   if(main.startsWith("thigh.")&&new T.Line3(joint("thigh"+side),joint("shin"+side)).closestPointToPointParameter(q,true)<.81)mask[i]=true
   if(main.startsWith("shin.")&&[1,2,3,4,5,8].includes(k)&&new T.Line3(joint("shin"+side),joint("ankle"+side)).closestPointToPointParameter(q,true)<.17)mask[i]=true
   if(y>1.29&&y<1.51&&ax<.167){
     const sideFraction=clamp((y-1.31)/.2,0,1)
     V0.setZ(i,.019+(z-.019)*(.79+.14*sideFraction))
   }
 }
 for(let j=0;j<g.index.length;j+=3){
   const a=g.index[j],b=g.index[j+1],c=g.index[j+2]
   if((mask[a]&&mask[b]&&mask[c])||(Number(mask[a])+Number(mask[b])+Number(mask[c])>=2&&V0.getY(a)>.535&&V0.getY(a)<.82))continue
   ;(hairAt[a]&&hairAt[b]&&hairAt[c]?hair:ids).push(a,b,c)
 }
 attr('color',rgb,3)
 geom.setIndex(ids.concat(hair))
 geom.addGroup(0,ids.length,0);geom.addGroup(ids.length,hair.length,1)
 const shade=[0xc5b39f,0xf2d7bb,0xe0b796,0xf0d5be,0xe4bf99,0xe9c3a8,0xf5d6be,0xe7bda3,0xf3d1bc,0x9c8272][k]
 const skin=new T.MeshStandardMaterial({map,normalMap:relief,normalScale:new T.Vector2(.38,.38),roughness:.66,vertexColors:true,color:shade,side:T.DoubleSide})
 skin.name='Skin · generic athlete'
 const hairMat=new T.MeshStandardMaterial({roughness:.87,color:0x272323,side:T.DoubleSide})
 hairMat.name='Cropped hair'
 const body=new T.SkinnedMesh(geom,[skin,hairMat])
 body.name='Athlete '+k;body.frustumCulled=false
 const bones={},origins={}
 for(const name of keys){
   origins[name]=joint(name)
   const b=bones[name]=new T.Bone()
   b.name=name
   const parent=g.parents[name]
   if(parent)bones[parent].add(b);else body.add(b)
   b.position.copy(origins[name])
   if(parent)b.position.sub(origins[parent])
 }
 body.updateMatrixWorld(true)
 body.bind(new T.Skeleton(Object.values(bones)))
 body.normalizeSkinWeights()
 const white=new T.MeshStandardMaterial({color:0xaaa095,roughness:.43})
 const brown=new T.MeshStandardMaterial({color:0x37251d,roughness:.3})
 const dark=new T.MeshStandardMaterial({color:0x100e0f,roughness:.24})
 for(const suffix of ['.L','.R']){
   const orb=new T.Mesh(new T.SphereGeometry(.0127,18,12),white)
   orb.position.set(suffix==='.L'?.0015:-.0015,-.0005,.004)
   const iris=new T.Mesh(new T.CircleGeometry(.0064,20),brown)
   iris.position.z=.0124
   const pupil=new T.Mesh(new T.CircleGeometry(.0037,16),dark)
   pupil.position.z=.01265
   orb.add(iris,pupil)
   bones['eye'+suffix].add(orb)
 }
 const bind=Object.fromEntries(keys.map(key=>[key,new M().makeTranslation(...origins[key].toArray())]))
 function setPose(maps){
   const absolutes={}
   for(const key of keys){
     const A=absolutes[key]=new M().multiplyMatrices(maps[key],bind[key])
     const parent=g.parents[key],b=bones[key]
     const local=parent?new M().copy(absolutes[parent]).invert().multiply(A):A
     b.matrixAutoUpdate=false;b.matrix.copy(local);b.matrixWorldNeedsUpdate=true
   }
   body.updateMatrixWorld(true)
 }
 return {body,origins,setPose,bones}
}
function solveArm(p,s,i,O,F,up,side,ball,k,fixed){
 const suffix=i===0?'.L':'.R',dir=i===0?1:-1
 const pt=name=>O[name+suffix],put=(key,m)=>s[key+suffix]=m
 const grip=fitGrip(p,i,ball,pt,put,side,up,F,k,fixed)
 const a=p[5+i],e=p[7+i],w=p[9+i],upper=delta(e,a),lower=delta(w,e)
 const elbow=unit(upper.clone().cross(lower),side)
 const restAxis=unit(delta(pt('fore'),pt('arm')).cross(delta(pt('hand'),pt('fore')))).multiplyScalar(dir)
 // Keep twist continuous through nearly straight elbows.
 const hint=side.clone().multiplyScalar(-dir)
 if(elbow.dot(hint)<0)elbow.negate()
 const pivot=unit(elbow.lerp(hint,.13))
 const a1=align(pt('arm'),pt('fore'),a,e,restAxis,pivot,1.04)
 const a2=align(pt('fore'),pt('hand'),e,w,restAxis,pivot,1.02)
 put('arm',a1);put('fore',a2)
 if(grip)return
 const wrist=pt('hand'),f3=pt('finger3-1')
 const handAxis=unit(delta(f3,wrist))
 const palm0=unit(handAxis.clone().cross(delta(pt('finger2-1'),pt('finger5-1'))).multiplyScalar(dir))
 const d=ball.distanceTo(w)
 const grab=1-T.MathUtils.smoothstep(d,.20,.32)
 const fore=unit(lower.clone()),toBall=unit(delta(ball,w))
 let forward=unit(fore.clone().lerp(toBall,.45*grab))
 let inward=side.clone().multiplyScalar(-dir).addScaledVector(up,-.4)
 const tangent=toBall.clone().addScaledVector(fore,-toBall.dot(fore))
 if(tangent.length()<.08)tangent.copy(up).negate()
 let palm=unit(inward.lerp(unit(tangent),grab))
 if(grab>.01){
   // Wrist, sphere and measured hand length determine a tangent grip.
   const tangentSign=unit(palm.clone().addScaledVector(toBall,-palm.dot(toBall)),up)
   const angle=Math.asin(clamp(.128/Math.max(.13,d),0,.95))
   const Tdir=toBall.clone().multiplyScalar(Math.cos(angle)).addScaledVector(tangentSign,-Math.sin(angle))
   forward=unit(forward.lerp(Tdir,grab))
   palm=unit(palm.lerp(toBall,grab))
 }
 if(Math.abs(palm.dot(forward))>.96)palm=F.clone().negate()
 const handBasis=frame(forward,palm).multiply(frame(handAxis,palm0).transpose())
 const scale=k===0?1.075:1.04
 const hand=transform(w,handBasis.clone().scale(new V(scale,scale,scale)),wrist)
 put('hand',hand)
 const curlAxis=unit(handAxis.clone().cross(palm0))
 for(let finger=1;finger<=5;finger++){
   let parent=hand
   for(let j=1;j<=3;j++){
     const name='finger'+finger+'-'+j,origin=pt(name)
     const amount=(finger===1?.45:1)*([0,.125,.15,.075][j]+grab*[0,.105,.145,.085][j]+(finger-3)*.015)
     const bend=new M().makeRotationAxis(curlAxis,amount)
     if(j===1) bend.multiply(new M().makeRotationAxis(palm0,dir*(finger-3)*(.025+.037*grab)))
     parent=parent.clone().multiply(transform(origin,bend,origin))
     put(name,parent)
   }
 }
}
export function solvePose(p,ball,O,k,fixed=false){
 const s={},c=mid(p[5],p[6]),h=mid(p[11],p[12]),ears=mid(p[3],p[4])
 const up=unit(delta(c,h),Y),f=unit(delta(p[5],p[6]).cross(up))
 const l=unit(up.clone().cross(f)),trunk=frame(l,up)
 s.chest=transform(c,trunk.clone(),O.chest)
 s.spine=transform(mid(h,c),trunk.clone(),O.spine)
 s.pelvis=transform(h,frame(delta(p[11],p[12]),up),O.pelvis)
 const look=faceDirection(p),headRot=frame(unit(Y.clone().cross(look)),unit(look.clone().cross(Y.clone().cross(look))))
 s.head=transform(ears,headRot,O.head)
 const neckBase=c.clone().addScaledVector(up,.095)
 const neckTop=O.head.clone().add(new V(0,-.043,0)).applyMatrix4(s.head)
 s.neck=align(O.neck,O.head,neckBase,neckTop,new V(1,0,0),l,1.05)
 for(let i=0;i<2;i++){
   const suffix=i===0?'.L':'.R',q=name=>O[name+suffix]
   const col=q('collar').clone().applyMatrix4(s.chest)
   s['collar'+suffix]=align(q('collar'),q('arm'),col,p[5+i],Y,up)
   s['eye'+suffix]=s.head
   solveArm(p,s,i,O,f,up,l,ball,k,fixed)
   const a=p[11+i],b=p[13+i],d=p[15+i]
   const ref=new V(1,0,0)
   s['thigh'+suffix]=align(q('thigh'),q('shin'),a,b,ref,l)
   s['shin'+suffix]=align(q('shin'),q('ankle'),b,d,ref,l)
   s['ankle'+suffix]=s['toes'+suffix]=transform(d,frame(l,Y),q('ankle'))
 }
 return {s,f,look}
}
export function faceDirection(p){
 const left=delta(p[3],p[4]);left.y=0
 const forward=unit(left.cross(Y)),nose=delta(p[0],mid(p[3],p[4]))
 const tilt=clamp((nose.y+.025)/.12,-.48,.37)
 forward.y=tilt
 return unit(forward)
}
export function makeAthlete(data,k,scene){
 const group=new T.Group()
 scene.add(group);group.visible=false
 const sk=makeSkin(data,k),kit=createKit(T,group,k)
 if(!kit.group.parent)group.add(kit.group)
 group.add(sk.body)
 let fine
 // Keep just one inspected kit at full resolution across the ten athletes.
 function setDetail(enabled){
   if(enabled&&!fine)fine=createKit(T,group,k,true)
   if(!enabled&&fine){fine.dispose();fine=null}
   kit.group.visible=!enabled
 }
 const update=(pose,ball,fixed=false)=>{
   pose=pose.slice()
   const {s,f}=solvePose(pose,ball,sk.origins,k,fixed)
   sk.setPose(s)
   const garment=fine||kit
   garment.update(pose,ball,f)
 }
 return {group,get ready(){return fine?Promise.all([kit.ready,fine.ready]):kit.ready},
         get detailed(){return !!fine},setDetail,update,...sk}
}
