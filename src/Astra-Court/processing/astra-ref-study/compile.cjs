const fs=require('node:fs'),samples=JSON.parse(fs.readFileSync('refs.json'));
const rows=[0,1,8,3].map(i=>{const {n,cam,uv,src}=samples[i];return {cam,n,uv,data:'data:image/png;base64,'+fs.readFileSync('pub/'+src).toString('base64')}});
fs.writeFileSync('pub/index.html',fs.readFileSync('index.template','utf8').replace('RECORDS',JSON.stringify(rows)));
