const fs=require('node:fs'),{execFileSync}=require('node:child_process'),path=require('node:path')
process.chdir(__dirname)
const root='../../Astra-Court/site/lab/fusion'
fs.mkdirSync(root,{recursive:true})
const src=require('../../depth/long-replay.json'), scene=require('../../Astra-Court/site/data/scene.json')
const cache=fs.mkdtempSync('/tmp/astra-region-')
try{
 const flags=execFileSync('pkg-config',['--cflags','--libs','libwebp','libturbojpeg'],{encoding:'utf8'}).trim().split(/\s+/)
 execFileSync('clang++',['-std=c++17','-O3','-ffast-math','-Wall','-Wextra','fuse.cpp',...flags,'-o',cache+'/fuse'],{stdio:'inherit',env:{...process.env,DEVELOPER_DIR:process.env.DEVELOPER_DIR||'/Library/Developer/CommandLineTools'}})
 const values=Float32Array.from([...scene.stations.flat(),...src.pose.flat(3).map(v=>.001*v)])
 if(values.length!==36+700*10*51)throw Error('Expected twelve cameras and 700 frames of ten 17-joint poses.')
 fs.writeFileSync(cache+'/input.bin',Buffer.from(values.buffer))
 execFileSync(cache+'/fuse',[cache,...process.argv.slice(2)],{stdio:'inherit'})
 const tiles=JSON.parse(fs.readFileSync(cache+'/tiles.json'))
 const manifest={
   version:1,atlas:'atlas.webp',width:2048,height:1280,columns:16,rows:10,tile:128,
   uv:'Top-left origin. Pixel centre = 128 * [slot, track] + 2.5 + 123 * [u,v]. RGB is display sRGB. Alpha is relative support.',
   method:'Screen all time steps by projected area, angle, original surface visibility and colour. Select time-separated observations, map visible surface points into anatomical coordinates, interpolate local depth and resample at four subpixel positions. Align torso, head and shorts patches against an observed reference. Downweight colour outliers and restore local contrast. Unseen parts have zero alpha.',
   limits:'A temporal material prior. Clothing motion, body pose error, motion blur, hair and partial occlusion can displace details. Confidence is a heuristic local support score, not a probability. A source region may be extended by foreground processing. The face tiles are especially small in the source.',
   credit:'Derived from AVS-VRU Basketball Long360 by Jiahao Wu et al., via BestWJH. Cropped, aligned, fused and resampled. CC BY 4.0.',
   source:'https://huggingface.co/datasets/BestWJH/VRU_Basketball',licence:'https://creativecommons.org/licenses/by/4.0/',
   frames:tiles.frames,fps:25,cameras:Array.from({length:12},(_,i)=>i*3),
   regions:['shirtFront','shirtBack','headFront','headBack','shortsFront','shortsBack',...['upperArm','forearm','thigh','shin','shoe'].flatMap(k=>[k+'Left',k+'Right'])],
   players:src.numbers.map((number,k)=>({track:k,team:k<5?'white':'navy',number,tiles:tiles.data.slice(k*16,k*16+16)}))
 }
 const out=process.argv.length>2?'./sample':root
 fs.mkdirSync(out,{recursive:true})
 fs.copyFileSync(cache+'/atlas.webp',out+'/atlas.webp')
 fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest))
 console.log('Wrote '+out+': '+fs.statSync(out+'/atlas.webp').size+' atlas bytes')
}finally{fs.rmSync(cache,{recursive:true,force:true})}
