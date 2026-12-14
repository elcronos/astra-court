const {fs,ort,nw,f32,ffmpeg,getTensor,F,path}=require('./tools.cjs'),{get}=require('./pose.cjs'),prompts=require('./taps.cjs')
const run=async()=>{
const decoder=await nw('prompt_encoder_mask_decoder')
for(const n of [475,170])for(let c=0;c<36;c+=3){
 if(process.argv[2]&& !process.argv.slice(2).includes(n+'-'+c))continue
 let ann=prompts[n][c];if(!ann)continue
 let [box,fg,bg,part]=ann
 const {head,chest}=get(n,c)
 if(!part)fg=[head,chest,...fg]
 const coords=[...fg,...bg].flatMap(([x,y])=>[x*1024/160,(y-96)*1024/288])
 const labels=[...fg.map(()=>1n),...bg.map(()=>0n)],b=box.map((p,i)=>i%2?(p-96)*1024/288:p*1024/160)
 const inputs={input_points:F(coords,[1,1,labels.length,2]),input_labels:getTensor('int64',BigInt64Array.from(labels),[1,1,labels.length]),input_boxes:F(b,[1,1,4])}
 for(let j=0;j<3;j++)inputs['image_embeddings.'+j]=getTensor('float32',f32(path(n,c,j).replace("cache","cache2")),[1,32*2**j+(j===2?128:0),256>>j,256>>j])
 const result=await decoder.run(inputs), scores=Array.from(result.iou_scores.data)
 console.log(n,c,scores.map(f=>+f.toFixed(3)),result.pred_masks.dims)
 fs.writeFileSync('cache2/res'+n+'-'+c+'.bin',Buffer.from(result.pred_masks.data.buffer))
 fs.writeFileSync('cache2/res'+n+'-'+c+'.json',JSON.stringify(scores))
}
}
run().catch(e=>{console.error(e);process.exitCode=1})
