const fs=require('fs'),path=require('path'),http=require('http')
const root=path.join(__dirname,'../Astra-Court/site')
const types={'.js':'text/javascript','.html':'text/html','.svg':'image/svg+xml','.css':'text/css','.webp':'image/webp','.mp4':'video/mp4','.jpg':'image/jpeg','.json':'application/json','.glb':'model/gltf-binary'}
http.createServer((req,res)=>{
 const rel=new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html')
 const file=path.resolve(root,'.'+(rel==='/'?'/index.html':rel))
 if(!file.startsWith(root+path.sep)||!/^\/[\w-]/.test(rel)&&rel!=='/'||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);res.end();return}
 const size=fs.statSync(file).size
 const m=/^bytes=(\d+)-(\d*)/.exec(req.headers.range||'')
 const start=m?Number(m[1]):0,end=m&&m[2]?Math.min(Number(m[2]),size-1):size-1
 if(start>end){res.writeHead(416);res.end();return}
 res.writeHead(m?206:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes','Content-Length':end-start+1,...(m?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
 if(req.method==='HEAD')res.end()
 else{
   const read=fs.createReadStream(file,{start,end})
   res.on('close',()=>read.destroy())
   read.pipe(res)
 }
}).listen(54797,'127.0.0.1')
