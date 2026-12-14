const fs=require('node:fs'),{picks}=require('./run.cjs')
const rows=[picks[0],picks[2],picks[1],picks[3]].map(r=>{
 const files={}
 for(const key of ['real4','bic','big4','hybrid','temporal']){
  files[key]='data:image/png;base64,'+fs.readFileSync(key+'-'+r.src).toString('base64')
 }
 return {...r,files}
})
fs.writeFileSync('site/index.html',fs.readFileSync('study.html.in','utf8').replace('DATA_HERE',()=>JSON.stringify(rows)))
