import * as T from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
window.pack=async function(){
  await document.fonts.ready
  const canvases={front:art(false),back:art(true),normal:normals()}
  const maps={}
  for(const [name,surface] of Object.entries(canvases)){
    const texture=new T.CanvasTexture(surface)
    if(name!=='normal')texture.colorSpace=T.SRGBColorSpace
    texture.name=name
    maps[name]=texture
  }
  const panel=key=>new T.MeshStandardMaterial({name:'Printed knit / '+key,map:maps[key],normalMap:maps.normal,normalScale:new T.Vector2(.37,.37),roughness:.79,metalness:0})
  const jersey=createGarment(T,panel('front'),panel('back'),new T.MeshStandardMaterial({color:0xefefef,roughness:.86}))
  for(const part of jersey.children)if(part.material.normalMap)part.geometry.computeTangents()
  jersey.userData={units:'metres',reference:'AVS-VRU Basketball Long360 · Jiahao Wu et al., via BestWJH · CC BY 4.0',url:'https://huggingface.co/datasets/BestWJH/VRU_Basketball',changes:'New geometry, procedural fabric and approximate printed artwork. Source images excluded.',scope:'Static jersey, estimated cut. Team and sponsor marks remain with their owners.'}
  const exporter=new GLTFExporter()
  const buffer=await exporter.parseAsync(jersey,{binary:true})
  const glb=await new Promise((resolve,reject)=>{
    const r=new FileReader()
    r.onload=()=>resolve(r.result.split(',')[1])
    r.onerror=()=>reject(r.error)
    r.readAsDataURL(new Blob([buffer]))
  })
  const files={'White-9.glb':glb}
  for(const [key,surface] of Object.entries(canvases))files['material/'+key+'.png']=surface.toDataURL().split(',')[1]
  return files
}
