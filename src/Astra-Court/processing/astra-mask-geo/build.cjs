if(process.platform==="darwin"&&!process.env.DEVELOPER_DIR)process.env.DEVELOPER_DIR="/Library/Developer/CommandLineTools"
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict')
const base=__dirname, cache=process.env.WORLD_CACHE || '/tmp/world'
const outputs=process.env.GEO_OUT||base, hd=process.env.HD_CACHE||'/tmp/worldhd'
const seg=process.env.MASK_DIR||'/tmp/astra-seg'
const run=(cmd,args,input)=>cp.execFileSync(cmd,args,{input,maxBuffer:12000000})
const file=path.join(base,'segment')
if(!fs.existsSync(file)||fs.statSync(file).mtimeMs<fs.statSync(path.join(base,'segment.cpp')).mtimeMs)
 run('clang++',['-O3','-std=c++17',path.join(base,'segment.cpp'),'-o',file])
const cameras=fs.readFileSync(path.join(cache,'cams.f32'))
const read=(file,nbytes,offset=0)=>{
 const fd=fs.openSync(file,'r'),b=Buffer.alloc(nbytes)
 try{assert.equal(fs.readSync(fd,b,0,nbytes,offset),nbytes);return b}finally{fs.closeSync(fd)}
}
for(const n of [170,475]){
 const buf=path.join(base,'frame'+n+'.dat')
 if(!fs.existsSync(buf)||process.env.FRESH_CACHE){
  const world=(key,size,nPlayer=10)=>read(path.join(cache,nPlayer===10?'':'officials',key+'.f32'),size*nPlayer*4,n*size*nPlayer*4)
  const centers=Buffer.concat([world('centers',3),world('centers',3,3)]),skeleton=Buffer.concat([world('pose',51),world('pose',51,3)])
  const origin=centers.subarray(0,12),ball=world('ball',3).subarray(0,12)
  for(let i=1;i<13;i++)for(let j=0;j<51;j++){
   const off=(i*51+j)*4
   skeleton.writeFloatLE(skeleton.readFloatLE(off)+centers.readFloatLE(i*12+j%3*4)-origin.readFloatLE(j%3*4),off)
  }
  const maps=[],rgb=[]
  for(let c=0;c<36;c+=3){
   const folder=path.join(hd,'v'+c)
   maps.push(read(path.join(folder,'local.f32'),36,n*13*36))
   rgb.push(run('ffmpeg',['-v','error','-threads','1','-i',path.join(folder,n+'.jpg'),'-vf','crop=160:384:0:0','-frames:v','1','-pix_fmt','bgr24','-f','rawvideo','-']))
  }
  fs.writeFileSync(buf,Buffer.concat([origin,ball,cameras,skeleton,...maps,...rgb]))
 }
 if(process.argv.includes('--prepare'))continue
 const mask=fs.readFileSync(path.join(seg,'mask'+n+'.bin'));assert.equal(mask.length,12*160*384)
 const result=run(file,[String(n),...process.argv.slice(2)],Buffer.concat([fs.readFileSync(buf),mask]))
 fs.writeFileSync(path.join(outputs,n+'.bin'),result)
 console.log('frame',n,'bytes',result.length,'vertices',result.readUInt16LE(12))
}
