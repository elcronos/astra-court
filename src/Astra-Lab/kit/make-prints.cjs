// Runtime uses the prebuilt files. Regenerate on macOS with PingFang SC.
// No camera pixels or downloaded logos are embedded in the kit prints.
const {chromium}=require('playwright'), fs=require('node:fs'), path=require('node:path')
const target=path.join(__dirname,'../../Astra-Court/site/lab/kit'), ref=path.join(__dirname,'../../Astra-White9')
const numbers=require('../../depth/long-replay.json').numbers
const names=['里勒','廖三宁','王少杰','张帆','陈国豪','徐昕','张皓嘉','任骏飞','胡明轩','沃特斯']
fs.mkdirSync(target,{recursive:true})
for(const file of ['front.png','back.png','normal.png'])fs.copyFileSync(path.join(ref,'material',file),path.join(target,file))
async function build(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage()
  await p.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><body></body>')
  // Render the common panel artwork at print time, before the digit and name.
  const paint=fs.readFileSync(path.join(ref,'tools/paint.js'),'utf8')
   .replace('nine(593,348)','').replace('nine(445,166)','').replace(/;\[\.\.\.'里勒'\].+/,'')
  await p.addScriptTag({content:paint+';window.blank=art;'})
  const files=await p.evaluate(({numbers,names})=>{
   const result={},whiteBase=[window.blank(false),window.blank(true)]
   for(let index=1;index<10;index++){
    const navy=index>=5
    const jersey=numbers[index]+''
    const c=document.createElement('canvas')
    c.width=1024;c.height=512
    const ctx=c.getContext('2d')
    ctx.scale(.512,.512)
    for(let back=0;back<2;back++){
     ctx.save();ctx.translate(back*1000,0)
     function print(str,x,y,w,h,fill,stroke,weight=900){
      ctx.save()
      ctx.font=weight+' 100px '+(/[0-9]/.test(str)?'"Helvetica Neue",Arial,sans-serif':'"PingFang SC",sans-serif')
      const m=ctx.measureText(str)
      ctx.translate(x,y)
      ctx.scale(w/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
      const l=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,t=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
      if(stroke){
       ctx.strokeStyle=stroke;ctx.lineWidth=4.2;ctx.lineJoin='round'
       ctx.strokeText(str,l,t)
      }
      ctx.fillStyle=fill;ctx.fillText(str,l,t);ctx.restore()
     }
     if(navy){
      ctx.fillStyle='#141f39';ctx.fillRect(0,0,1000,1000)
      ctx.fillStyle='#8d233b';ctx.fillRect(0,332,16,668);ctx.fillRect(984,332,16,668)
      for(let i=28;i<970;i+=12){
        ctx.fillStyle='rgba(140,161,202,.043)';ctx.fillRect(i,0,2,1000)
      }
      if(back){
       print('昊铂汽车',500,271,586,99,'#e9f0fb')
       ctx.fillStyle='#b23948';ctx.fillRect(465,102,70,46)
       ctx.fillStyle='#efdad8';ctx.fillRect(473,120,54,6)
      }else{
       ctx.fillStyle='#ced9e4';ctx.fill(new Path2D('M441 296 Q478 263 510 269 L570 293 Q510 282 480 291 L448 303Z'))
       print('广东',500,435,630,145,'#e7eff6','#b14759')
       print('GUANGDONG',500,550,409,34,'#e8e9ed',null,700)
       print('CBA',692,314,68,31,'#e7eff6')
       ctx.fillStyle='#bd5263';ctx.fillRect(666,257,51,48)
      }
     }else ctx.drawImage(whiteBase[back],0,0,1000,1000)
     const ink=navy?'#e2e8f3':'#503771'
     print(jersey,500,back?594:navy?709:443,(back?195:104)*jersey.length,back?334:167,ink,navy?'#89344c':'#edc153')
     if(back){
      const name=names[index]
      ;[...name].forEach((v,i)=>print(v,500+(i-(name.length-1)*.5)*(name.length===2?226:155),863,115,91,navy?'#e9eff9':'#19485a'))
     }
     ctx.restore()
    }
    result[index+'.webp']=c.toDataURL('image/webp',.96).split(',')[1]
   }
   return result
  },{numbers,names})
  for(const [file,bytes] of Object.entries(files))fs.writeFileSync(path.join(target,file),Buffer.from(bytes,'base64'))
 }finally{await browser.close()}
}
build().catch(e=>{console.error(e);process.exitCode=1})
