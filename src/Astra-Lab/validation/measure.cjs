// Score and export paired crops. Input views have identical calibrated intrinsics,
// projection, frame and dimensions. No image-space optimisation is performed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const sharp=require(process.env.SHARP||'sharp')
process.chdir(__dirname)
const lens=JSON.parse(fs.readFileSync('cache/lens.json'))
const folder='../../Astra-Court/site/lab/validation/'
const list=[]
async function read(file){
 const {data,info}=await sharp('cache/'+file+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 assert(info.channels===4)
 return data
}
function write(name,data,w,h){
 return sharp(data,{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(folder+name+'.png')
}
const palette=[[22,40,53],[20,118,136],[55,198,162],[247,188,74],[244,95,67]]
function heat(v){
 const s=Math.min(3.9999,v/20),k=Math.floor(s)
 return palette[k].map((x,c)=>Math.round(x+(s-k)*(palette[k+1][c]-x)))
}
function measure(raw,mask,render){
 const map=Buffer.alloc(raw.length)
 let intersection=0,union=0,error=0,squared=0,predictionOnly=0,referenceOnly=0
 for(let i=0;i<raw.length;i+=4){
   const sensor=mask[i/4]===255,model=render[i+3]>=128
   if(!sensor&&!model)continue
   union++
   if(sensor&&model){
     intersection++
     let delta=0
     for(let k=0;k<3;k++){
       const d=Math.abs(raw[i+k]-render[i+k]);delta+=d;squared+=d*d
     }
     error+=delta
     map.set([...heat(delta/3),255],i)
   }else{
     if(sensor)referenceOnly++
     else predictionOnly++
     map.set(sensor?[126,157,252,255]:[225,139,231,255],i)
   }
 }
 assert(intersection>0&&union===intersection+predictionOnly+referenceOnly)
 return {metrics:{intersection,union,referenceOnly,predictionOnly,iou:intersection/union,mae:error/(intersection*3),psnr:10*Math.log10(255*255*intersection*3/squared)},map}
}
async function run(){
 for(const {n,w,h,x,y} of lens.samples){
    const raw=await read('sensor-'+n),mask=fs.readFileSync('cache/mask-'+n+'.bin'),detail=await read('detail-'+n),base=await read('colour-'+n)
    assert([raw,detail,base].every(a=>a.length===w*h*4)&&mask.length===w*h)
    const A=measure(raw,mask,detail),B=measure(raw,mask,base)
    assert(A.metrics.intersection===B.metrics.intersection&&A.metrics.union===B.metrics.union)
    const cut=Buffer.from(raw)
    for(let i=0;i<w*h;i++){
      if(!mask[i])cut.fill(0,i*4,i*4+4)
    }
    await Promise.all(Object.entries({sensor:raw,cut,detail,base,error:A.map,baseerror:B.map}).map(([name,file])=>write(name+'-'+n,file,w,h)))
    list.push({frame:n,seconds:n/25,crop:[x,y,w,h],...A.metrics,baseMae:B.metrics.mae,basePsnr:B.metrics.psnr})
 }
 const mean=rows=>Object.fromEntries(['iou','mae','psnr','baseMae','basePsnr'].map(key=>[key,rows.reduce((acc,item)=>acc+item[key],0)/rows.length]))
 const report={
  camera:1,sourceCameras:Array.from({length:12},(_,i)=>3*i),player:'White #9',source:'AVS-VRU Basketball Long360 • Jiahao Wu et al. via BestWJH • CC BY 4.0',
  footage:'https://huggingface.co/datasets/BestWJH/VRU_Basketball',cameraFile:'long360/view_001.mp4',crc32:'876ca731',
  pipeline:'Astra Court captured player mesh only. Native 4K sensor crop [x, y, width, height]. Calibration from the supplied camera rig. The held-out video does not enter player tracking, geometry, appearance or model alignment.',
  reference:'SAM 2 with human prompts on sensor crops, first mask, majority filter, small-component removal and local court paint and shoe exclusions on frames 170 and 650. Imperfect masks include occlusion uncertainty.',
  scoring:'IoU on whole player silhouette vs visible camera mask. MAE and PSNR computed in 8-bit display RGB over their pixel intersection. Base uses vertex colour only. Detail uses the paused photographic texture path. Means give each of the nine frames equal weight.',
  mean:mean(list),specialMean:mean(list.filter(x=>[170,475].includes(x.frame))),regularMean:mean(list.filter(x=>![170,475].includes(x.frame))),samples:list
 }
 fs.writeFileSync(folder+'metrics.json',JSON.stringify(report,null,2)+'\n')
 console.table(list.map(({frame,iou,mae,baseMae,psnr})=>({frame,iou:iou.toFixed(3),mae:mae.toFixed(2),baseMae:baseMae.toFixed(2),psnr:psnr.toFixed(2)})))
 console.log(report.mean,report.specialMean,report.regularMean)
}
run().catch(e=>{console.error(e);process.exit(1)})
