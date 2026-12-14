const ort=require('onnxruntime-node');
(async()=>{for(const f of ['prompt_encoder_mask_decoder','vision_encoder']){
const s=await ort.InferenceSession.create('models/'+f+'.onnx',{intraOpNumThreads:5});console.log(f,s.inputMetadata,s.outputMetadata);await s.release()}})().catch(e=>console.log(e))
