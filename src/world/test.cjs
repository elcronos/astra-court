const fs=require('fs'),esbuild=require('esbuild'),{chromium}=require('playwright')
const files=['volume','gallery','baskets']
const src=files.map(f=>fs.readFileSync('world/'+f+'.js','utf8')).join('\n')
const textures=Object.fromEntries(fs.readdirSync('world').filter(n=>n.endsWith('.jpg')).map(n=>[n,'data:image/jpeg;base64,'+fs.readFileSync('world/'+n).toString('base64')]))
const init=`
import * as T from 'three'
const V=T.Vector3,renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1200,745)
document.body.append(renderer.domElement)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(44,1200/745,.024,180), sun=new T.DirectionalLight(0xffffff,1.65)
scene.background=new T.Color('#080e14')
sun.position.set(4,18,6)
scene.add(new T.HemisphereLight(0xf9fcff,0xcbb7ae,1.63),sun)
const maps={}, l=new T.TextureLoader()
const players=volumes(T,scene,${JSON.stringify(JSON.parse(fs.readFileSync('depth/longposes.json')).filter((p,i)=>i%3===0).map(p=>{
 const {M,T}=JSON.parse(fs.readFileSync('depth/longcourt.json'))
 return M.map((row,i)=>row.reduce((sum,x,j)=>sum+x*p.C[j],T[i]))
}))})
let gal
window.setup=async textures=>{
 await Promise.all(Object.entries(textures).map(async ([file,url])=>{
  const t=await l.loadAsync(url);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;maps[file]=t
 }))
 const m=new T.Mesh(new T.PlaneGeometry(19.2,32),new T.MeshBasicMaterial({map:maps['floor.jpg']}));m.rotation.x=-Math.PI/2;m.position.z=14;scene.add(m)
 gal=createGallery(T,scene,maps);createBaskets(T,scene,maps)
}
window.shot=async ([bytes,pos,target,im,cal])=>{
 const tex=await l.loadAsync('data:image/jpeg;base64,'+im)
 tex.flipY=false;tex.minFilter=T.LinearFilter;tex.generateMipmaps=false
 players.photo(tex,new Float32Array(Uint8Array.from(atob(cal),s=>s.charCodeAt(0)).buffer))
 players.decode(Uint8Array.from(atob(bytes),s=>s.charCodeAt(0)))
 cam.position.set(...pos);cam.lookAt(...target);gal.update(cam.position)
 renderer.render(scene,cam)
 return renderer.domElement.toDataURL('image/jpeg',.95).split(',')[1]
}
`
;(async()=>{
 const code=esbuild.buildSync({stdin:{contents:src+init,resolveDir:process.cwd()},nodePaths:[process.env.NODE_PATH],write:false,bundle:true,minify:true}).outputFiles[0].text
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=metal','--enable-webgl']})
 try{
 const page=await browser.newPage({offline:true})
 page.on('pageerror',console.error)
 await page.setContent('<body><script>'+code+'</script>')
 await page.evaluate(textures=>window.setup(textures),textures)
 const scenes=[
 [195,[6,4,20],[4,1.6,26]],
 [195,[9,2,28],[4.8,1.65,26]],
 [195,[5,7,26],[5,1,26.001]],
 [195,[14,13,15],[0,1,21]],
 [0,[0,21,14],[0,0,14.001]],
 [387,[4,6,5],[0,1.6,2.4]]]
 for(const [i,[n,p,t]] of scenes.entries()){
  const [,data,,mat,,jpg]=fs.readFileSync('world/frames-hq/'+n+'.js','utf8').split('"')
  const shot=await page.evaluate(input=>window.shot(input),[data,p,t,jpg,mat])
  fs.writeFileSync('/tmp/world/test'+i+'.jpg',Buffer.from(shot,'base64'))
 }
 }finally{await browser.close()}
})()
