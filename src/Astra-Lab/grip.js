// Infer the hand pose against the measured ball sphere. Coordinates in metres.
// The fitting points are the actual exposed hand vertices of the skinned mesh.
// The contact is a physical prior, not a measurement of finger motion.
import {Matrix4,Vector3,MathUtils} from 'three'
const C=MathUtils.clamp,S=MathUtils.smoothstep,V=Vector3,M=Matrix4
const sub=(a,b)=>a.clone().sub(b)
const unit=(a,fallback)=>a.lengthSq()>1e-9?a.normalize():fallback.clone()
const around=(origin,m,anchor)=>new M().makeTranslation(origin.x,origin.y,origin.z).multiply(m).multiply(new M().makeTranslation(-anchor.x,-anchor.y,-anchor.z))
function frame(x,y){
 const z=new V().crossVectors(x,y).normalize()
 return new M().makeBasis(x,new V().crossVectors(z,x).normalize(),z)
}
let contacts
export function prepareGrip(mesh){
 if(contacts)return
 contacts=[[],[]]
 const names=Object.keys(mesh.parents)
 for(const i of new Set(mesh.index)){
   const key=names[mesh.bone[i*4]]
   if(!/^(hand|finger)/.test(key)) continue
   const fi=key.startsWith('hand')?0:Number(key[6])
   const hand=key.endsWith('.L')?0:1
   const list=(contacts[hand][fi]??=[])
   const contributions=[]
   for(let j=0;j<4;j++){
     const index=4*i+j,w=mesh.weights[index]
     if(!w)continue
     const joint=names[mesh.bone[index]]
     const segment=joint.startsWith('finger')?3*(Number(joint[6])-1)+Number(joint[8]):0
     contributions.push({segment,w})
   }
   list.push({x:mesh.xyz[3*i],y:mesh.xyz[3*i+1],z:mesh.xyz[3*i+2],contributions})
 }
}
// Minimum distance in world space, using the same linear skinning as the shader.
function closest(vertices,mats,ball,stride=1){
 let best=Infinity
 for(let p=0;p<vertices.length;p+=stride){
   const {x,y,z,contributions}=vertices[p]
   let dx=-ball.x,dy=-ball.y,dz=-ball.z
   for(let j=0;j<contributions.length;j++){
     const {segment,w}=contributions[j],m=mats[segment].elements
     dx+=w*(x*m[0]+y*m[4]+z*m[8]+m[12])
     dy+=w*(x*m[1]+y*m[5]+z*m[9]+m[13])
     dz+=w*(x*m[2]+y*m[6]+z*m[10]+m[14])
   }
   best=Math.min(best,dx*dx+dy*dy+dz*dz)
 }
 return Math.sqrt(best)
}
export function fitGrip(p,i,ball,pt,put,side,up,F,k,fixed=false){
 const observed=p[9+i],elbow=p[7+i],raw=observed.distanceTo(ball)
 if(!contacts||raw>=.345)return false
 const dir=i===0?1:-1,scale=k===0?1.075:1.04
 const radius=.1197,points=contacts[i]
 // A misplaced wrist cannot be allowed to sit inside the ball. Bias the
 // correction toward the elbow when the observed direction is unreliable.
 const back=unit(sub(elbow,ball),side.clone().multiplyScalar(dir))
 const away=unit(sub(observed,ball),back).lerp(back,1-S(raw,.035,.155))
 // The sequence solver already includes ball clearance. Keep its wrist pivot
 // fixed and use palm rotation and finger flexion to follow the ball.
 const dist=fixed?raw:raw<.174?.174:raw<.194?.174+.020*((raw-.174)/.020)**2*(2-(raw-.174)/.020):raw
 const w=fixed?observed:ball.clone().addScaledVector(unit(away,back),dist)
 if(!fixed)p[9+i]=w
 const fore=unit(sub(w,elbow),F)
 const toBall=unit(sub(ball,w),F)
 const activity=1-S(dist,.219,.32)
 const toward=side.clone().multiplyScalar(-dir).addScaledVector(up,-.4)
 const tangent=toBall.clone().addScaledVector(fore,-toBall.dot(fore))
 if(tangent.length()<.08)tangent.copy(up).negate()
 const inward=unit(toward.lerp(unit(tangent,F),activity),F)
 let sweep=inward.clone().addScaledVector(toBall,-inward.dot(toBall))
 if(sweep.lengthSq()<.001)sweep=new V().crossVectors(toBall,side)
 if(sweep.lengthSq()<.001)sweep=new V().crossVectors(toBall,up)
 sweep.normalize()
 const wrist=pt('hand'),axis=unit(sub(pt('finger3-1'),wrist),F)
 const normal=unit(axis.clone().cross(sub(pt('finger2-1'),pt('finger5-1'))).multiplyScalar(dir),up)
 const curl=unit(axis.clone().cross(normal),side)
 const bind=frame(axis,normal).transpose()
 const mats=Array(16),keys=Array(16)
 let target=1-S(dist,.25,.32)
 let theta=Math.asin(C((.169-.022*S(dist,.21,.283))/dist,0,.99))
 // With a constrained wrist, open the fingers and roll the palm slightly
 // toward the little finger on approach. The same prior applies to both hands.
 const spread=.025+(fixed?.085:.037)*activity
 if(fixed)theta-=.12*activity
 function bend(f,q){
   let parent=mats[0]
   for(let j=1;j<=3;j++){
     const id=(f-1)*3+j,name=keys[id]??=('finger'+f+'-'+j)
     const origin=pt(name)
     const rest=([0,.125,.15,.075][j]+(f-3)*.015)*(f===1?.45:1)
     const flex=rest*(1-activity)+activity*([0,.23,.29,.16][j]+(f-3)*.015)*(f===1?-.1:.9)+q*[0,.62,.34,.20][j]
     const m=new M().makeRotationAxis(curl,flex)
     if(j===1)m.multiply(new M().makeRotationAxis(normal,dir*(f-3)*spread))
     parent=mats[id]=parent.clone().multiply(around(origin,m,origin))
   }
 }
 function palm(angle){
   const along=toBall.clone().multiplyScalar(Math.cos(angle)).addScaledVector(sweep,-Math.sin(angle))
   const x=unit(fore.clone().lerp(toBall,.45*activity).lerp(along,target),along)
   let y=unit(inward.clone().lerp(toBall,target),toBall)
   if(Math.abs(x.dot(y))>.978)y=sweep
   const rot=frame(x,y)
   if(fixed)rot.multiply(new M().makeRotationX(-dir*.08*activity))
   rot.multiply(bind).scale(new V(scale,scale,scale))
   mats[0]=around(w,rot,wrist)
   for(let f=1;f<=5;f++)bend(f,0)
 }
 palm(theta)
 // Rotate each digit until its closest skin point lies just outside the
 // leather. If the palm is too close, increase wrist extension first.
 for(let iter=0;iter<6;iter++){
   let miss=closest(points[0],mats,ball)-radius
   for(let f=1;f<=5;f++)miss=Math.min(miss,closest(points[f],mats,ball,1)-radius)
   if(miss>-.00026||iter===5)break
   target=Math.min(1,target+Math.min(.50,.05-miss*12))
   theta+=Math.min(.24,.006-miss*7.5)
   palm(theta)
 }
 for(let f=1;f<=5;f++){
   let lo=-.48,hi=.48*activity
   const dist0=closest(points[f],mats,ball)
   if(Math.abs(dist0-radius)<.0008)continue
   if(dist0<radius)hi=0;else lo=0
   for(let j=0;j<7;j++){
     const q=(lo+hi)/2
     bend(f,q)
     if(closest(points[f],mats,ball)<radius)hi=q
     else lo=q
   }
   bend(f,lo)
   if(closest(points[f],mats,ball)<Math.min(dist0,radius-.0002))bend(f,0)
 }
 put('hand',mats[0])
 for(let j=1;j<16;j++)put(keys[j],mats[j])
 return true
}
