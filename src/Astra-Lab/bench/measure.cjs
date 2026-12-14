// Reuse the fixed masks and native-resolution crops from the baseline evaluation.
// Report both per-method intersections and a common pixel set for colour comparisons.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const sharp=require(process.env.SHARP||'sharp')
process.chdir(__dirname)
const destination='../../Astra-Court/site/lab/bench/'
const references='../validation/cache/'
const lens=JSON.parse(fs.readFileSync(references+'lens.json'))
const {appHash,results}=JSON.parse(fs.readFileSync('cache/render.json'))
assert.equal(appHash,crypto.createHash('sha256').update(fs.readFileSync(destination+'../app.js')).digest('hex'),'Rerun render.cjs after a lab build')
const baseline=JSON.parse(fs.readFileSync(destination+'../validation/metrics.json'))
const methods=['without','fused','rigged']
const samples=[]
async function read(file,w,h){
 const {data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 assert.equal(info.width,w);assert.equal(info.height,h);assert.equal(info.channels,4)
 return data
}
function metrics(raw,mask,render,common){
 let intersection=0,union=0,error=0,squared=0,onCommon=0,fixedError=0,predictionOnly=0,referenceOnly=0
 for(let i=0;i<raw.length;i+=4){
  const observed=mask[i/4]===255,predicted=render[i+3]>=128
  if(!observed&&!predicted)continue
  union++
  if(!observed){predictionOnly++;continue}
  if(!predicted){referenceOnly++;continue}
  intersection++;if(common[i/4])onCommon++
  for(let k=0;k<3;k++){
   const d=Math.abs(raw[i+k]-render[i+k])
   if(common[i/4])fixedError+=d
   error+=d;squared+=d*d
  }
 }
 assert(intersection>0&&onCommon>0&&union===intersection+predictionOnly+referenceOnly)
 return {intersection,union,predictionOnly,referenceOnly,iou:intersection/union,mae:error/(3*intersection),psnr:10*Math.log10(255*255*intersection*3/squared),sharedPixels:onCommon,sharedMae:fixedError/(3*onCommon)}
}
async function main(){
 for(const {n,w,h,x,y} of lens.samples){
  const raw=await read(references+'sensor-'+n+'.png',w,h)
  const mask=fs.readFileSync(references+'mask-'+n+'.bin')
  const renders=await Promise.all(methods.map(mode=>read('cache/'+mode+'-'+n+'.png',w,h)))
  assert.equal(mask.length,w*h)
  // Verify that disabling the temporal correction exactly recovers the
  // previous experimental prediction in the same calibrated image plane.
  assert(renders[0].equals(await read(destination+'../validation/detail-'+n+'.png',w,h)),'Baseline RGB or alpha changed at frame '+n)
  const common=mask.map((x,i)=>x===255&&renders.every(r=>r[i*4+3]>=128)?1:0)
  const row={frame:n,seconds:n/25,crop:[x,y,w,h]}
  for(const [j,mode] of methods.entries()){
    row[mode]=metrics(raw,mask,renders[j],common)
    if(j)await sharp(renders[j],{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(destination+mode+'-'+n+'.png')
  }
  const old=baseline.samples.find(r=>r.frame===n)
  for(const key of ['iou','mae','psnr'])assert.equal(row.without[key],old[key])
  assert.equal(row.fused.iou,row.without.iou)
  samples.push(row)
 }
 const mean={}
 for(const mode of methods){
  mean[mode]={}
  for(const field of ['iou','mae','psnr','sharedMae'])mean[mode][field]=samples.reduce((a,row)=>a+row[mode][field],0)/samples.length
 }
 const report={
   player:'White #9',camera:1,sourceCameras:baseline.sourceCameras,source:baseline.source,footage:baseline.footage,
   cameraFile:baseline.cameraFile,crc32:baseline.crc32,reference:baseline.reference,
   protocol:'Nine fixed times from a single held-out camera. Shared calibration. Same crop, frame and reference mask as the earlier evaluation. Camera 01 frames and masks are withheld from fitting. These are follow-up measurements on a previously inspected holdout, not a fresh blind test.',
   methods:{without:'Lab capture with temporal correction disabled, verified pixel-identical to the original paused replay.',fused:'Lab capture with paused detail and the temporal material atlas enabled.',rigged:'Lab fitted anatomy with the real replay pose, skinned mesh, kit, estimated grip and rig lighting.'},
   metrics:'Each method uses the same reference with alpha threshold 128 for the prediction. Silhouette IoU uses the crop. MAE and PSNR use the intersection of each prediction with the reference. Shared MAE uses only pixels common to the reference and every prediction. Units are 8-bit display RGB. Each frame has equal weight.',
   appSha256:appHash,maxProjectionDiscrepancyPx:Math.max(...results.map(r=>r.projectionError)),
   mean,framesWithLowerErrorAfterFusion:samples.filter(r=>r.fused.mae<r.without.mae).length,samples
 }
 fs.writeFileSync(destination+'metrics.json',JSON.stringify(report,null,2)+'\n')
 console.table(mean)
 console.log('Frames with lower MAE from fusion',report.framesWithLowerErrorAfterFusion)
}
main().catch(e=>{console.error(e);process.exitCode=1})
