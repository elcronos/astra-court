// Decode the exact production surfaces, remove the renderer's spare buffer
// capacity and pack the ten players as independent vertex-coloured meshes.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = process.env.ROOT || path.resolve(__dirname,'../../..')
const modules = process.env.ASTRA_MODULES || (fs.existsSync(path.join(root,'world/node_modules/three')) ? path.join(root,'world/node_modules') : require('node:path').resolve(__dirname,'../../../../node_modules'))
const here = process.env.GEO_OUT || __dirname
const hero = process.env.WHITE_GEO || path.resolve(__dirname,'../astra-mask-geo')
const credits = 'Adapted from AVS-VRU Long360 via BestWJH, Jiahao Wu et al., https://huggingface.co/datasets/BestWJH/VRU_Basketball CC BY 4.0 https://creativecommons.org/licenses/by/4.0/'
const decoder = new Function(fs.readFileSync(path.join(root,'world/volume.js'),'utf8')+'\nreturn volumes')()
const numbers = JSON.parse(fs.readFileSync(path.join(root,'depth/long-replay.json'))).numbers
const stations = new Float32Array(Uint8Array.from(fs.readFileSync(path.join(process.env.WORLD_CACHE||path.resolve(__dirname,'..'),'cams.f32'))).buffer)
const cameras = Array.from({length:12},(_,i)=>Array.from(stations.slice(i*3,i*3+3)))
// In Node the binary path of the exporter only needs Blob.arrayBuffer().
globalThis.FileReader ??= class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
async function main(){
 const load = file=>import(require('node:url').pathToFileURL(path.join(modules,'three',file)).href)
 const T = await load('build/three.module.js')
 const {GLTFExporter} = await load('examples/jsm/exporters/GLTFExporter.js')
 const {GLTFLoader} = await load('examples/jsm/loaders/GLTFLoader.js')
 const pack = decoder(T,new T.Scene(),cameras)
 const exporter = new GLTFExporter()
 exporter.register(writer=>({beforeParse(){writer.json.asset.copyright=credits}}))
 for(const n of [170,475]){
  const parts = Array.from({length:10},(_,k)=>fs.readFileSync(k?path.join(here,n+'-'+k+'.bin'):path.join(hero,n+'.bin')))
  pack.decode(Buffer.concat(parts))
  const scene = new T.Scene()
  scene.name = 'Astra World '+(n/25).toFixed(2)+'s'
  const material = new T.MeshStandardMaterial({vertexColors:true,roughness:0.92,metalness:0,side:T.DoubleSide})
  let vertices=0,triangles=0
  for(const [index,part] of parts.entries()){
   const src=pack.models[index], g=src.geometry, count=part.readUInt16LE(12)
   const geo = new T.BufferGeometry()
   const indices=g.index.array.slice(0,g.drawRange.count)
   const used=new Uint8Array(count)
   for(const i of indices){assert(i<count);used[i]=1}
   assert(!used.includes(0),'unreferenced vertices')
   assert(indices.length>0 && indices.length%3===0)
   geo.setIndex(new T.BufferAttribute(indices,1))
   for(const name of ['position','normal','color']){
    const data=g.attributes[name].array.slice(0,count*3)
    assert(data.every(Number.isFinite))
    if(name==='color')assert(data.every(x=>x>=0&&x<=1))
    geo.setAttribute(name,new T.BufferAttribute(data,3))
   }
   geo.normalizeNormals()
   const v=new T.Vector3()
   for(let i=0;i<count;i++){
    v.fromBufferAttribute(geo.attributes.normal,i)
    assert(Math.abs(v.length()-1)<1e-5,'degenerate normal')
   }
   geo.computeBoundingBox()
   const extent=geo.boundingBox.getSize(v)
   assert(extent.y>1.15&&extent.y<2.7)
   assert(geo.boundingBox.min.y+src.position.y>=-1e-4)
   const mesh=new T.Mesh(geo,material)
   mesh.name=(index<5?'White':'Navy')+' #'+numbers[index]
   mesh.position.copy(src.position)
   mesh.userData={team:index<5?'White':'Navy',jersey:numbers[index],frame:n,seconds:n/25}
   scene.add(mesh)
   vertices+=count
   triangles+=indices.length/3
  }
  const output=await exporter.parseAsync(scene,{binary:true,trs:true})
  const bytes=Buffer.from(output)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString('utf8'))
  assert.equal(meta.asset.copyright,credits)
  assert.equal(meta.asset.version,'2.0')
  assert.equal(meta.meshes.length,10)
  assert.equal(meta.nodes.length,10)
  assert.equal(meta.buffers.length,1)
  assert(!meta.buffers[0].uri)
  const roundtrip=await new GLTFLoader().parseAsync(output,'')
  assert.equal(roundtrip.scene.children.length,10)
  for(const [i,mesh] of roundtrip.scene.children.entries()){
   const original=scene.children[i]
   assert(mesh.isMesh&&mesh.position.equals(original.position))
   assert.equal(meta.nodes[i].name,original.name)
   assert.equal(mesh.geometry.index.count,original.geometry.index.count)
   for(const attr of ['position','normal','color']){
    assert.deepEqual(mesh.geometry.attributes[attr].array,original.geometry.attributes[attr].array)
   }
   assert.deepEqual(mesh.geometry.index.array,original.geometry.index.array)
  }
  const target=path.join(here,n+'.glb')
  fs.writeFileSync(target+'.tmp',bytes)
  fs.renameSync(target+'.tmp',target)
  console.log({frame:n,players:10,vertices,triangles,bytes:bytes.length,roundtrip:true})
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})
