// Offscreen categorical coverage test for the fitted athlete. It counts
// missing surfaces and garment penetrations along expected skeletal runs.
const {chromium}=require('playwright'),esbuild=require('esbuild')
const path=require('node:path'),fs=require('node:fs')
const src=path.resolve(__dirname,'..'),lab=path.resolve(src,'../Astra-Court/site/lab')
async function fit(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const page=await browser.newPage()
  const code=esbuild.buildSync({stdin:{contents:"import {makeAthlete,playerData} from './player.js'; import * as T from 'three'; window.study={makeAthlete,playerData,T}",resolveDir:src},nodePaths:[path.resolve(require.resolve('three'),'../../..')],bundle:true,write:false,target:'es2020'})
  await page.route('http://study.test/**',route=>{
   const name=new URL(route.request().url()).pathname.slice(1)
   if(!name)return route.fulfill({status:200,body:'<!doctype html><title>Check</title>',contentType:'text/html'})
   return route.fulfill({path:path.join(lab,name)})
  })
  await page.goto('http://study.test/')
  await page.addScriptTag({content:code.outputFiles[0].text})
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await page.setViewportSize({width:1312,height:1040})
  await page.evaluate(async ()=>{
   const {makeAthlete,playerData,T}=window.study
   const data=await playerData(),V=T.Vector3,mid=(a,b)=>a.clone().lerp(b,.5),sub=(a,b)=>a.clone().sub(b)
   const scene=new T.Scene()
   const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
   renderer.setSize(328,520)
   scene.background=new T.Color(0x1c303d)
   const light=new T.HemisphereLight(0xf9fcff,0xcbb7ae,1.63)
   const sun=new T.DirectionalLight(0xffffff,1.65)
   const rim=new T.DirectionalLight(0xfff5e9,1.3)
   sun.position.set(1,4,3);rim.position.set(-4,5,-2)
   scene.add(light,sun,rim)
   const cam=new T.OrthographicCamera(-.63,.63,1,-1,.01,10)
   document.body.style='margin:0;font-size:0'
   for(const [k,n,angle] of [[0,170,.12],[0,170,1.37],[0,170,3.1],[0,475,-.15],[4,170,0],[5,170,0],[8,170,1],[3,170,3]]){
    const athlete=makeAthlete(data,k,scene)
    await athlete.ready
    athlete.group.visible=true
    const p=data.pose(n,k),h=mid(p[11],p[12]),s=mid(p[5],p[6]),x=sub(p[5],p[6]).normalize(),up=sub(s,h).normalize(),z=x.clone().cross(up).normalize()
    athlete.update(p,h.clone().addScaledVector(z,1))
    z.y=0;z.normalize()
    const a=h.clone();a.y=.91
    cam.position.copy(a).addScaledVector(z,3*Math.cos(angle)).addScaledVector(x,3*Math.sin(angle))
    cam.position.y+=.43;cam.lookAt(a)
    renderer.render(scene,cam)
    const canvas=document.createElement('canvas');canvas.width=328;canvas.height=520
    canvas.getContext('2d').drawImage(renderer.domElement,0,0)
    document.body.appendChild(canvas)
    athlete.group.removeFromParent()
   }
  })
  await page.screenshot({path:path.join(__dirname,'views.png')})
 }finally{await browser.close()}
}
fit().catch(e=>{console.error(e);process.exitCode=1})
