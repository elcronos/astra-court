if(process.platform==='darwin'&&!process.env.DEVELOPER_DIR)process.env.DEVELOPER_DIR='/Library/Developer/CommandLineTools'
const fs=require('node:fs'),cp=require('node:child_process'),path=require('node:path'),assert=require('node:assert/strict')
const base=__dirname, cache=process.env.WORLD_CACHE || '/tmp/world'
const outputs=process.env.GEO_OUT||base, hd=process.env.HD_CACHE||'/tmp/worldhd'
const seg=process.env.MASK_DIR||'/tmp/astra-team-seg'
const run=(cmd,args,input)=>cp.execFileSync(cmd,args,{input,maxBuffer:12000000})
const file=path.join(base,'segment')
const prep=process.argv.includes('--prepare')
if(!prep&&(!fs.existsSync(file)||fs.statSync(file).mtimeMs<fs.statSync(path.join(base,'segment.cpp')).mtimeMs))
 run('clang++',['-O3','-std=c++17',path.join(base,'segment.cpp'),'-o',file])
const cameras=fs.readFileSync(path.join(cache,'cams.f32'))
const read=(file,nbytes,offset=0)=>{
 const fd=fs.openSync(file,'r'),b=Buffer.alloc(nbytes)
 try{assert.equal(fs.readSync(fd,b,0,nbytes,offset),nbytes);return b}finally{fs.closeSync(fd)}
}
for(const n of [170,475]){
 const world=(key,size,nPlayer=10)=>read(path.join(cache,nPlayer===10?'':'officials',key+'.f32'),size*nPlayer*4,n*size*nPlayer*4)
 const centers=Buffer.concat([world('centers',3),world('centers',3,3)]),joints=Buffer.concat([world('pose',51),world('pose',51,3)])
 let tiles
 for(let k=1;k<10;k++){
  const id=n+'-'+k,buf=path.join(base,'frame'+id+'.dat')
  if(process.env.ONLY&&!process.env.ONLY.split(',').includes(id))continue
  if(!fs.existsSync(buf)||process.env.FRESH_CACHE){
   const origin=centers.subarray(k*12,k*12+12),ball=world('ball',3).subarray(k*12,k*12+12)
   const skeleton=Buffer.from(joints)
   for(let i=0;i<13;i++)if(i!==k)for(let j=0;j<51;j++){
    const off=(i*51+j)*4
    skeleton.writeFloatLE(skeleton.readFloatLE(off)+centers.readFloatLE(i*12+j%3*4)-origin.readFloatLE(j%3*4),off)
   }
   const maps=[],rgb=[]
   if(!tiles)tiles=Array.from({length:12},(_,v)=>run('ffmpeg',['-v','error','-threads','1','-i',path.join(hd,'v'+v*3,n+'.jpg'),'-frames:v','1','-pix_fmt','bgr24','-f','rawvideo','-']))
   for(let c=0;c<36;c+=3){
    const folder=path.join(hd,'v'+c)
    maps.push(read(path.join(folder,'local.f32'),36,(n*13+k)*36))
    const b=Buffer.alloc(384*160*3)
    assert.equal(tiles[c/3].length,13*b.length)
    for(let y=0;y<384;y++)tiles[c/3].copy(b,480*y,480*(13*y+k),480*(13*y+k+1))
    rgb.push(b)
   }
   fs.writeFileSync(buf,Buffer.concat([origin,ball,cameras,skeleton,...maps,...rgb]))
  }
  if(prep)continue
  const source=path.join(seg,id+'.bin')
  if(process.env.PARTIAL&&!fs.existsSync(source))continue
  const mask=fs.readFileSync(source);assert.equal(mask.length,12*160*384)
  const result=run(file,[String(n),String(k),...process.argv.slice(2)],Buffer.concat([fs.readFileSync(buf),mask]))
  const target=path.join(outputs,id+'.bin')
  fs.writeFileSync(target+'.tmp',result)
  fs.renameSync(target+'.tmp',target)
  console.log('mesh',id,'bytes',result.length,'vertices',result.readUInt16LE(12))
 }
}
