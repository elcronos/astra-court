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
  const result=await page.evaluate(async all=>{
   const {makeAthlete,playerData,T}=window.study
   const data=await playerData()
   const V=T.Vector3,mid=(a,b)=>a.clone().lerp(b,.5),sub=(a,b)=>a.clone().sub(b)
   const scene=new T.Scene()
   const renderer=new T.WebGLRenderer({antialias:false})
   renderer.setSize(520,760)
   const target=new T.WebGLRenderTarget(520,760)
   renderer.setRenderTarget(target)
   const pixels=new Uint8Array(520*760*4)
   const light=new T.HemisphereLight(0xffffff,0xffffff,2.6)
   scene.add(light)
   const cam=new T.OrthographicCamera(-.78,.78,1.14,-1.14,.01,10)
   const allSamples=[],gaps={},bleeds={}
   for(const k of all?[0,1,2,3,4,5,6,7,8,9]:[0]){
    const athlete=makeAthlete(data,k,scene)
    await athlete.ready
    athlete.group.visible=true
    const red=new T.MeshBasicMaterial({color:0xff0000,side:T.DoubleSide})
    const green=new T.MeshBasicMaterial({color:0x00ff00,side:T.DoubleSide})
    const blue=new T.MeshBasicMaterial({color:0x0000ff,side:T.DoubleSide})
    athlete.group.traverse(o=>{
     if(o.isSkinnedMesh)o.material=[red,red]
     else if(o.isMesh)o.material=o.name.startsWith('Jersey')?green:blue
    })
    for(const n of all?[170,475]:[0,140,170,232,416,475,695]){
     const p=data.pose(n,k)
     const h=mid(p[11],p[12]),s=mid(p[5],p[6]),x=sub(p[5],p[6]).normalize(),up=sub(s,h).normalize(),z=x.clone().cross(up).normalize()
     athlete.update(p,h.clone().addScaledVector(z,1))
     const lines=[
      ['core',s,h,.19,.96,.06,x,true],
      ['coreNarrow',s,h,.23,.90,.106,x,true],
      ['neck',s,mid(p[3],p[4]),-.2,.95,.035,x,false]
     ]
     for(let i=0;i<2;i++){
      lines.push(['thigh'+i,p[11+i],p[13+i],.025,.63,.05,x,true])
      lines.push(['liner'+i,p[11+i],p[13+i],.59,.74,.03,x,true])
      lines.push(['knee'+i,p[13+i],p[15+i],-.18,.33,.026,x,false])
      lines.push(['sock'+i,p[15+i],p[13+i],-.05,.36,.026,x,true])
      lines.push(['upper'+i,p[5+i],p[7+i],-.02,.97,.024,x,i===k&&k<2])
      lines.push(['lower'+i,p[7+i],p[9+i],-.06,.84,.024,x,i===k&&k<2])
     }
     for(let dir=0;dir<4;dir++){
      const fields={},heading=[z,x,z.clone().negate(),x.clone().negate()][dir]
      cam.position.copy(h).addScaledVector(heading,3);cam.lookAt(h);cam.updateMatrixWorld()
      renderer.render(scene,cam,target)
      renderer.readRenderTargetPixels(target,0,0,520,760,pixels)
      for(const [name,a,b,start,end,r,axis,covered] of lines){
       let count=0,empty=0,exposed=0
       for(let j=0;j<=26;j++)for(let t=-2;t<=2;t++){
        const point=a.clone().lerp(b,start+(end-start)*j/26).addScaledVector(axis,r*t/2).project(cam)
        const offset=4*(Math.floor((point.x+1)*260)+520*Math.floor((point.y+1)*380))
        if(offset>=0&&offset<pixels.length){
         count++
         if(!pixels[offset]&&!pixels[offset+1]&&!pixels[offset+2])empty++
         if(covered&&pixels[offset])exposed++
        }
       }
       const gap=empty/count,bleed=exposed/count
       if(gap>(gaps[name]?.gap||0))gaps[name]={n,k,dir,gap}
       if(bleed>(bleeds[name]?.bleed||0))bleeds[name]={n,k,dir,bleed}
       if(dir===0&&k===0&&(gap||bleed))fields[name]=[empty,exposed]
      }
      if(Object.keys(fields).length)allSamples.push({k,n,dir,fields})
     }
    }
    athlete.group.removeFromParent()
   }
   return {allSamples,gaps,bleeds}
  },process.argv.includes('--all'))
  console.log(JSON.stringify(result,null,2))
 }finally{await browser.close()}
}
fit().catch(e=>{console.error(e);process.exitCode=1})
