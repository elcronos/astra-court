// Manual person prompts marked on the 236 x 354 camera-01 thumbnails before
// inspecting predictions. No model projections enter the prompts or masks.
const prompts={
 50:[[69,42,165,315],[[116,62],[120,139],[74,129],[157,171],[100,240],[135,237],[100,301],[135,295]],[[158,69],[176,139],[188,158],[121,252],[67,155]]],
 150:[[54,55,193,281],[[99,75],[104,119],[66,125],[157,152],[118,221],[125,263],[180,188]],[[62,205],[88,245],[54,139],[102,251],[156,236],[62,265]]],
 170:[[36,50,215,318],[[99,72],[126,125],[64,155],[44,154],[98,232],[109,282],[176,251],[199,298]],[[50,173],[27,139],[172,138],[201,249],[130,247],[172,95]]],
 250:[[38,50,177,319],[[158,74],[123,104],[136,146],[82,182],[88,237],[59,282],[62,304]],[[35,221],[124,228],[151,162],[163,130],[90,305]]],
 350:[[44,53,184,328],[[120,74],[115,131],[95,149],[147,157],[175,152],[66,244],[93,252],[149,238],[170,311]],[[53,29],[46,178],[47,123],[54,201],[94,224],[165,199]]],
 450:[[63,48,188,322],[[104,66],[93,132],[126,118],[158,105],[85,198],[91,263],[138,234],[94,311],[160,272]],[[54,107],[147,175],[119,265],[171,156]]],
 475:[[74,45,174,309],[[110,67],[121,120],[90,170],[151,130],[119,207],[104,251],[93,297],[159,290]],[[71,105],[54,234],[124,289],[168,114]]],
 550:[[43,45,178,303],[[126,64],[118,136],[70,156],[57,182],[163,133],[111,208],[93,243],[79,292],[97,281]],[[57,195],[65,96],[130,38],[160,240],[33,146]]],
 650:[[47,59,198,321],[[128,83],[101,153],[68,177],[145,120],[171,108],[120,234],[95,249],[74,306],[153,287]],[[51,103],[50,170],[89,61],[185,84],[115,271],[164,210]]]
}
const fs=require('node:fs'),path=require('node:path')
const sharp=require(process.env.SHARP||'sharp')
const ort=require(process.env.ORT_PATH||'onnxruntime-node')
process.chdir(__dirname)
const lens=JSON.parse(fs.readFileSync('cache/lens.json'))
const session=file=>ort.InferenceSession.create((process.env.SAM_DIR||'/tmp/astra-seg/models')+'/'+file+'.onnx',{intraOpNumThreads:5,interOpNumThreads:1})
const tensor=(values,dims)=>new ort.Tensor('float32',Float32Array.from(values),dims)
const L=1024*1024
;(async()=>{
 const enc=await session('vision_encoder'),dec=await session('prompt_encoder_mask_decoder'),frames=[]
 for(const {n,w,h} of lens.samples){
   const [box,fg,bg]=prompts[n]
   const file='cache/sensor-'+n+'.png'
   const rgb=await sharp(file).resize(1024,1024,{fit:'fill',kernel:'linear'}).removeAlpha().raw().toBuffer()
   const floats=new Float32Array(L*3)
   for(let k=0;k<3;k++)for(let i=0;i<L;i++)floats[k*L+i]=(rgb[3*i+k]/255-[.485,.456,.406][k])/[.229,.224,.225][k]
   const bin='cache/sam-'+n
   let embeddings
   if(!fs.existsSync(bin+'-2')) {
     embeddings=await enc.run({pixel_values:new ort.Tensor('float32',floats,[1,3,1024,1024])})
     for(let j=0;j<3;j++)fs.writeFileSync(bin+'-'+j,Buffer.from(embeddings['image_embeddings.'+j].data.buffer))
   }else{
     embeddings={}
     for(let j=0;j<3;j++){
       const b=fs.readFileSync(bin+'-'+j)
       embeddings['image_embeddings.'+j]=new ort.Tensor('float32',new Float32Array(b.buffer,b.byteOffset,b.byteLength/4),[1,[32,64,256][j],256>>j,256>>j])
     }
   }
   const scale=(p,i)=>p*1024/(i%2?354:236)
   const labels=BigInt64Array.from([...fg.map(()=>1n),...bg.map(()=>0n)])
   const input={...embeddings,input_points:tensor(fg.concat(bg).flat().map(scale),[1,1,labels.length,2]),input_labels:new ort.Tensor('int64',labels,[1,1,labels.length]),input_boxes:tensor(box.map(scale),[1,1,4])}
   const result=await dec.run(input),scores=Array.from(result.iou_scores.data),best=0
   console.log(n,scores.map(x=>x.toFixed(3)),best)
   const mask=result.pred_masks.data.subarray(best*65536,(best+1)*65536)
   const bytes=Buffer.alloc(w*h)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=Math.max(0,Math.min(254.999,(x+.5)*256/w-.5)),v=Math.max(0,Math.min(254.999,(y+.5)*256/h-.5))
      const k=(v|0)*256+(u|0),dx=u%1,dy=v%1
      bytes[y*w+x]=((1-dy)*((1-dx)*mask[k]+dx*mask[k+1])+dy*((1-dx)*mask[k+256]+dx*mask[k+257]))>0?255:0
   }
   // Clear isolated speckles and pinholes in the first mask from SAM 2.
   // This rule applies to all nine frames, without using the render.
   const src=Buffer.from(bytes)
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
     let count=0
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)count+=src[(y+j)*w+x+i]
     bytes[y*w+x]=count>=5*255?255:0
   }
   const visited=new Uint8Array(w*h)
   for(let j=0;j<w*h;j++){
     if(!bytes[j]||visited[j])continue
     const cells=[j];visited[j]=1
     for(let i=0;i<cells.length;i++)for(let l of [cells[i]-w,cells[i]+w,cells[i]-1,cells[i]+1]){
       if(bytes[l]&&!visited[l]){visited[l]=1;cells.push(l)}
     }
     if(cells.length<40)for(const p of cells)bytes[p]=0
   }
   // On these two reference frames the court paint crosses the leg gap.
   // At 6.80 the defender's shoe also touches the outside of the right ankle.
   for(let i=0;i<bytes.length;i++){
     const u=(i%w)*236/w,v=Math.floor(i/w)*354/h
     if(n===170 && ((u>114 && u<153 && v>243 && v<275)||(u>183 && v<268 && v>240)))bytes[i]=0
     if(n===650 && u>94 && u<116 && v>264 && v<279)bytes[i]=0
   }
   const raw=await sharp(file).removeAlpha().raw().toBuffer()
   const rgba=Buffer.alloc(w*h*4)
   for(let p=0;p<bytes.length;p++){
     for(let k=0;k<3;k++)rgba[p*4+k]=raw[3*p+k]
     rgba[p*4+3]=bytes[p]
   }
   fs.writeFileSync('cache/mask-'+n+'.bin',bytes)
   frames.push(await sharp(rgba,{raw:{width:w,height:h,channels:4}}).resize(236,354).png().toBuffer())
 }
 await sharp({create:{width:716,height:1070,channels:3,background:'#16232e'}}).composite(frames.map((input,i)=>({input,left:i%3*240,top:Math.floor(i/3)*358}))).png().toFile('cache/masks.png')
})().catch(e=>{console.error(e);process.exitCode=1})
