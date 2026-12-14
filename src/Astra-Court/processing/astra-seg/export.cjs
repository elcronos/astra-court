const {fs,ffmpeg}=require('./tools.cjs'),assert=require('node:assert/strict')
const dest=process.argv[2]
for(const n of [170,475])for(const scale of [1,2]){
 const masks=fs.readFileSync('mask'+(scale===2?'2x':'')+n+'.bin'),size=160*scale*384*scale
 const dir=dest+'/frame-'+n+'/'+scale+'x'
 fs.mkdirSync(dir,{recursive:true})
 assert.equal(masks.length,12*size)
 for(let j=0;j<12;j++){
  const one=masks.subarray(j*size,j*size+size)
  const disabled=(n===170&&j===6)||(n===475&&j===2)
  assert.equal(one.some(x=>x>127),!disabled)
  const name=dir+'/camera-'+String(j*3).padStart(2,'0')+(disabled?'-excluded':'')+'.png'
  ffmpeg(['-f','rawvideo','-pix_fmt','gray','-s',160*scale+'x'+384*scale,'-i','pipe:0','-frames:v','1',name],one)
  const data=ffmpeg(['-i',name,'-pix_fmt','gray','-f','rawvideo','pipe:1'])
  assert(data.equals(one))
 }
 console.log(n,scale+'x','12 masks verified including blocked view')
}
