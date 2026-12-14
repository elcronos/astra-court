const {chromium}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../node_modules'))+'/playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
   const p=await b.newPage({viewport:{width:1200,height:630}})
   await p.goto('http://127.0.0.1:54784/?t=6.8&zoom=1.22&pan=2.1,0,.45&yaw=2.81&pitch=.235')
   await p.locator('#status').waitFor({state:'hidden'})
   await p.addStyleTag({content:`
     body{padding:0}header,footer,#transport,main>*:not(canvas){display:none!important}
     main{border-radius:0}
     aside{position:absolute;inset:0;z-index:10;background:linear-gradient(90deg,#071118 1%,rgba(6,16,24,.92) 18%,rgba(7,16,25,.70) 32%,transparent 63%),linear-gradient(0deg,#07111866,transparent 27%);padding:56px;display:flex;flex-flow:column;justify-content:center}
     aside h1{position:absolute;top:54px;font-size:36px}aside h1 img{width:48px;margin-right:13px}aside h1 span{font-size:19px;letter-spacing:4px;margin-left:16px}
     aside h2{font:900 80px/.98 system-ui;letter-spacing:-4.6px;margin-top:0}
     em{color:var(--mint);font-style:normal}aside p{position:absolute;bottom:54px;margin:0;display:flex;align-items:center;gap:14px;font:600 18px var(--mono);letter-spacing:2px;text-transform:uppercase}
     aside p:before{content:"";width:44px;height:3px;background:var(--mint)}
   `})
   await p.evaluate(()=>{
     const aside=document.createElement('aside')
     aside.append(document.querySelector('h1').cloneNode(true))
     aside.insertAdjacentHTML('beforeend','<h2>Step inside<br><em>the replay.</em></h2><p>Interactive 3D</p>')
     document.body.append(aside)
   })
   await p.waitForTimeout(1100)
   await p.screenshot({path:__dirname+'/site/cover.jpg',type:'jpeg',quality:93})
 }finally{await b.close()}
})()
