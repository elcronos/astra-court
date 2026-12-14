// Bake the corrected frame into a neutral bind pose and preserve the joint tree.
// The live uniforms refit from landmarks. The portable mesh has approximate
// weights for that cloth so downstream editors can pose it independently.
import * as T from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {makeAthlete,playerData} from './player.js'
window.exportAthlete=async(fitted=false)=>{
 const V=T.Vector3,scene=new T.Scene(),data=await playerData()
 if(fitted)await data.loadFit()
 const A=makeAthlete(data,0,scene),p=data.pose(170,0,fitted),ball=new V(4.8863,.8538,23.9481)
 if(fitted){
   const response=await fetch('../data/tracks.bin')
   if(!response.ok)throw Error('Missing reference tracks')
   ball.fromArray(new Int16Array(await response.arrayBuffer()),63*170).multiplyScalar(.001)
   A.setDetail(true)
 }
 await A.ready
 A.update(p,ball,fitted)
 A.group.visible=true;A.group.updateMatrixWorld(true);A.body.skeleton.update()
 const names=Object.keys(A.bones)
 const bonePos=names.map(name=>new V().setFromMatrixPosition(A.bones[name].matrixWorld))
 const parts=new Map()
 const plain=new T.MeshStandardMaterial({vertexColors:true,roughness:.76,side:T.DoubleSide})
 plain.name='Trim, hair and eyes'
 const stash=(mat)=>{
   if(!parts.has(mat))parts.set(mat,{positions:[],indices:[],uv:[],color:[],joints:[],weights:[]})
   return parts.get(mat)
 }
 const index=s=>names.indexOf(s)
 const clamp=t=>Math.min(1,Math.max(0,t))
 function cloth(v,mesh){
   if(mesh.name.includes('shoe'))return [[index('ankle.'+(mesh.name.startsWith('Left')?'L':'R')),1]]
   const h=p[11].clone().lerp(p[12],.5),c=p[5].clone().lerp(p[6],.5)
   const line=new T.Line3(h,c),u=clamp(line.closestPointToPointParameter(v,true))
   if(mesh.name.includes('Jersey')||mesh.name.includes('binding')){
      return [[2,clamp(u*2-1)],[1,1-Math.abs(2*u-1)],[0,clamp(1-2*u)]]
   }
   const list=[[5,7,'arm'],[7,9,'fore'],[11,13,'thigh'],[13,15,'shin']]
   let best=[[0,1]],d=v.distanceTo(h)*.67
   for(const [a,b,name] of list)for(let i=0;i<2;i++){
     const segment=new T.Line3(p[a+i],p[b+i])
     const q=segment.closestPointToPoint(v,true,new V())
     if(q.distanceTo(v)<d){best=[[index(name+(i?'.R':'.L')),1]];d=q.distanceTo(v)}
   }
   return best
 }
 const bounds=new T.Box3()
 A.group.traverseVisible(mesh=>{
   if(!mesh.isMesh)return
   const geo=mesh.geometry,at=geo.attributes,ix=geo.index
   const groups=Array.isArray(mesh.material)?geo.groups:[{start:0,count:ix?ix.count:at.position.count,materialIndex:0}]
   for(const g of groups){
     const mat=Array.isArray(mesh.material)?mesh.material[g.materialIndex]:mesh.material
     const simple=!mat.map&&!mat.normalMap
     const bucket=stash(simple?plain:mat),map=new Map()
     for(let j=g.start;j<g.start+g.count;j++){
       const i=ix?ix.getX(j):j
       if(!map.has(i)){
         map.set(i,bucket.positions.length/3)
         const v=new V().fromBufferAttribute(at.position,i)
         let weights
         if(mesh.isSkinnedMesh){
           mesh.applyBoneTransform(i,v)
           weights=Array.from({length:4},(_,q)=>[at.skinIndex.array[4*i+q],at.skinWeight.array[4*i+q]])
         }
         v.applyMatrix4(mesh.matrixWorld)
         bounds.expandByPoint(v)
         bucket.positions.push(v.x,v.y,v.z)
         const eye=mesh.parent.isBone||mesh.parent.parent?.isBone
         if(!weights)weights=eye?[[index('eye.'+(v.x>p[0].x?'L':'R')),1]]:cloth(v,mesh)
         for(let j=0;j<4;j++){
           const w=weights[j]?.[1]??0
           bucket.joints.push(w?weights[j][0]:0);bucket.weights.push(w)
         }
         if(!simple)bucket.uv.push(at.uv.getX(i),at.uv.getY(i))
         if(mat.vertexColors&&at.color)bucket.color.push(...new T.Color().fromBufferAttribute(at.color,i).toArray())
         else if(simple)bucket.color.push(...mat.color.toArray())
       }
       bucket.indices.push(map.get(i))
     }
   }
 })
 const center=bounds.getCenter(new V());center.y=bounds.min.y
 const result=new T.Scene()
 result.userData={title:'White 9 • 06.80 s',credit:'AVS-VRU Basketball Long360, Jiahao Wu et al. via BestWJH, CC BY 4.0. MakeHuman geometry and Aksel maps by Mindfront, CC0.',source:'https://huggingface.co/datasets/BestWJH/VRU_Basketball',notes:'Standalone fitted pose. Generic face and inferred fingers. New skin weights on garments approximate their motion.'}
 const bones=names.map((name,i)=>{
   const b=new T.Bone();b.name=name;b.position.copy(bonePos[i]).sub(center)
   return b
 })
 for(let i=bones.length-1;i>=0;i--){
   const par=index(data.mesh.parents[names[i]])
   if(par===-1)result.add(bones[i])
   else{bones[i].position.sub(bones[par].position);bones[par].add(bones[i])}
 }
 result.updateMatrixWorld(true)
 const sk=new T.Skeleton(bones)
 for(const [mat,g] of parts){
   const geo=new T.BufferGeometry()
   geo.setIndex(g.indices)
   geo.setAttribute('position',new T.Float32BufferAttribute(g.positions,3))
   geo.translate(-center.x,-center.y,-center.z)
   if(g.uv.length)geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2))
   if(g.color.length)geo.setAttribute('color',new T.Float32BufferAttribute(g.color,3))
   geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(g.joints,4))
   geo.setAttribute('skinWeight',new T.Float32BufferAttribute(g.weights,4))
   geo.computeVertexNormals()
   if(mat.normalMap)geo.computeTangents()
   const m=new T.SkinnedMesh(geo,mat);m.normalizeSkinWeights();m.name=mat.name
   m.bind(sk);result.add(m)
 }
 const buffer=await new GLTFExporter().parseAsync(result,{binary:true,maxTextureSize:1024})
 return new Promise((resolve,reject)=>{
   const r=new FileReader()
   r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject
   r.readAsDataURL(new Blob([buffer]))
 })
}
