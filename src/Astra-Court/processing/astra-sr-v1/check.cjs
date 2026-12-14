const fs=require('fs')
const {picks}=require('./run.cjs')
let css='<style>*{margin:0}body{display:grid;grid-template-columns:repeat(4,300px);background:#14161b;color:#ddd;font:16px system-ui}img{width:300px;height:600px;margin-top:-42px}section{overflow:hidden;height:347px}b{display:block;position:relative;z-index:2;background:#14161b}</style>'
for(let r of picks)for(const m of ['bic','multi','real4','big4']){
 let file=m+'-'+r.src
 if(!fs.existsSync('site/'+file))fs.symlinkSync(m=='multi'?'/tmp/astra-msr/'+r.src:'../'+file,'site/'+file)
 css+='<section><b>'+m+'</b><img src="'+file+'"></section>'
}
fs.writeFileSync('site/test.html',css)
