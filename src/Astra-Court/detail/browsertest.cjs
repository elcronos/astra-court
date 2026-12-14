const fs=require('node:fs'),path=require('node:path')
const deps=process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules')
const pw=require(deps+'/playwright')
const js=fs.readFileSync(__dirname+'/decode.js','utf8')
;(async()=>{
 for(const name of ['chromium','webkit']){
   const browser=await pw[name].launch(name==='chromium'?{channel:'chrome'}:{})
   try{
     const page=await browser.newPage()
     for(const n of [0,234,380,699]){
       const file=fs.readFileSync(__dirname+'/../site/detail/'+n+'.bin')
       const data=await page.evaluate(async ({encoded,js})=>{
         const T={Texture:class{constructor(image){this.image=image}},LinearFilter:1006}
         const decode=new Function(js+';return unpackDetail')()
         const bytes=Uint8Array.from(atob(encoded),v=>v.charCodeAt(0))
         const {texture,projections,witnesses}=await decode(T,bytes.buffer)
         const {width,height}=texture.image
         const sample=Object.assign(document.createElement('canvas'),{width,height})
         const ctx=sample.getContext('2d')
         ctx.drawImage(texture.image,0,0)
         const pixels=ctx.getImageData(0,0,width,height).data
         let opaque=0
         for(let i=3;i<pixels.length;i+=4)if(pixels[i])opaque++
         const report={width,height,opaque,vertices:witnesses.reduce((a,b)=>a+b.length,0)}
         if(width!==1800||height!==2304||opaque>pixels.length/8||opaque<100000||witnesses.length!==10||projections.length!==1080||texture.flipY||texture.generateMipmaps)throw Error(JSON.stringify(report))
         texture.image.close?.()
         return report
       },{encoded:file.toString('base64'),js})
       console.log(name,n,data)
     }
   }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exit(1)})
