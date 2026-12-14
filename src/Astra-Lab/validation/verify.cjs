const {chromium,webkit,devices}=require((process.env.ASTRA_MODULES||require('node:path').resolve(__dirname,'../../../node_modules'))+'/playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),http=require('node:http')
const sharp=require(process.env.SHARP||'sharp')
process.chdir(__dirname)
const root=path.resolve('../../Astra-Court/site'),dir=root+'/lab/validation/'
const data=JSON.parse(fs.readFileSync(dir+'metrics.json','utf8'))
async function validate(){
 for(const row of data.samples){
    const image=key=>sharp(dir+key+'-'+row.frame+'.png').ensureAlpha().raw().toBuffer()
    const [sensor,cut,detail,base]=await Promise.all(['sensor','cut','detail','base'].map(image))
    const plus={count:0,area:0,rgb:0,base:0,squares:0}
    for(let i=0;i<sensor.length;i+=4){
      const m=cut[i+3]>127,r=detail[i+3]>127
      if(r||m)plus.area++
      if(!r||!m)continue
      plus.count++
      for(let k=i;k<i+3;k++){
        assert.equal(cut[k],sensor[k])
        plus.rgb+=Math.abs(detail[k]-sensor[k])
        plus.base+=Math.abs(base[k]-sensor[k])
        plus.squares+=(detail[k]-sensor[k])**2
      }
    }
    assert.equal(row.iou,plus.count/plus.area)
    assert.equal(row.mae,plus.rgb/(3*plus.count))
    assert.equal(row.baseMae,plus.base/(3*plus.count))
    assert(Math.abs(row.psnr-(20*Math.log10(255)-10*Math.log10(plus.squares/(3*plus.count))))<1e-9)
 }
 assert(!data.sourceCameras.includes(data.camera))
 console.log('All nine metrics independently reproduced from visible output files.')
}
const serve=http.createServer((req,res)=>{
 let rel=new URL(req.url,'http://localhost/').pathname
 if(rel.endsWith('/'))rel+='index.html'
 const file=path.resolve(root,'.'+rel)
 if(!file.startsWith(root+'/')||!fs.existsSync(file))return res.writeHead(404).end()
 res.writeHead(200,{'Content-Type':{'.png':'image/png','.html':'text/html','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml'}[path.extname(file)]})
 fs.createReadStream(file).pipe(res)
})
async function check(browser,device){
 const p=await browser.newPage(device)
 const errors=[]
 p.setDefaultTimeout(7000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 const url='http://127.0.0.1:'+serve.address().port+'/lab/validation/'
 await p.goto(url)
 await p.waitForSelector('#plot button')
 const click=s=>device.hasTouch?p.locator(s).tap():p.locator(s).click()
 const width=device.viewport.width
 const wait=async()=>{
   await p.waitForFunction(()=>[...document.querySelectorAll('figure img')].every(i=>i.complete&&i.naturalWidth>0))
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 await wait()
 await p.screenshot({path:'cache/report-'+width+'.png',fullPage:true})
 await click('#base');assert.equal(await p.locator('#mae').innerText(),'12.00')
 await click('#mask');await wait()
 await click('#difference');assert(await p.locator('dialog').isVisible())
 await click('dialog button')
 await click('#next');await wait()
 await click('#prev');await wait()
 await click('#detail')
 for(const [i,s] of data.samples.entries()){
   await p.locator('#time').selectOption(String(i));await wait()
   assert.equal(await p.locator('#mae').innerText(),s.mae.toFixed(2))
   assert.equal(await p.locator('#iou').innerText(),(s.iou*100).toFixed(1)+'%')
   assert.equal(await p.locator('#return').getAttribute('href'),'../?t='+s.seconds+'&view=court')
 }
 await click('#plot button:nth-child(3)')
 assert.equal(new URL(p.url()).searchParams.get('frame'),'170')
 await click('summary');await wait()
 assert.deepEqual(errors,[])
 console.log('Browser OK',width)
 await p.close()
}
;(async()=>{
 await validate()
 await new Promise(resolve=>serve.listen(0,'127.0.0.1',resolve))
 const a=await chromium.launch({channel:'chrome'}),b=await webkit.launch()
 try{
 await Promise.all([check(a,{viewport:{width:1250,height:920}}),check(a,{viewport:{width:320,height:670},isMobile:true,hasTouch:true}),check(b,{...devices['iPhone 13'],deviceScaleFactor:1})])
 }finally{await a.close();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>serve.close())
