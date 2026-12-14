// Local QA, display-colour measurements and a static proof for mobile previews.
// Read-only sampling from the four recorded crops, no replacement image pixels.
const fs=require('node:fs'), assert=require('node:assert/strict')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright')
process.chdir(path.resolve(__dirname,'..'))
const url=pathToFileURL(path.resolve('White-9.html')).href
const samples=[
  ['Jersey front',0,71,111,7],['Jersey back',1,68,132,7],['Jersey in shadow',3,136,133,7],
  ['Sponsor ink',1,97,115,3],['Left sleeve',1,56,139,7],['Left sleeve in shadow',3,190,173,7],
  ['Shorts',1,74,177,7],['Shoe toe',2,102,337,7],['Shoe heel',1,64,320,7],
  ['Laces',0,70,283,3],['Laces',2,95,315,3],['Hair at nape',1,93,75,7]
]
async function main(){
  const browser=await chromium.launch({headless:true,channel:'chrome'})
  try{
    const page=await browser.newPage({viewport:{width:1240,height:928},deviceScaleFactor:1,reducedMotion:'reduce'})
    const errors=[],requests=[]
    page.on('pageerror',e=>errors.push(String(e)))
    page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
    await page.goto(url)
    await page.waitForFunction(()=>window.viewerReady)
    const manifest=JSON.parse(fs.readFileSync('player.json','utf8'))
    const result=await page.evaluate(async ({samples,paths})=>{
      const images=Array.from(document.querySelectorAll('.shots img'))
      await Promise.all(images.map(im=>im.decode()))
      const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
      return samples.map(([name,n,x,y,size])=>{
        const im=images[n],offset=(size-1)/2
        c.canvas.width=im.naturalWidth;c.canvas.height=im.naturalHeight
        c.drawImage(im,0,0)
        const pixels=c.getImageData(x-offset,y-offset,size,size).data
        const rgb=[0,1,2].map(i=>pixels.filter((b,k)=>k%4===i).sort()[(size*size-1)/2])
        return {name,source:paths[n],center:[x,y],size,sRGB:rgb,hex:'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('')}
      })
    },{samples,paths:manifest.frames.map(f=>f.path)})
    fs.writeFileSync('material/samples.json',JSON.stringify({
      method:'Per-channel median sRGB from a square of native pixels centred at zero-based x, y from the top left of each source crop.',
      limitations:'Recorded colours include exposure, reflections, motion blur and compression. Use these values to judge a render under game lighting. They are unsuitable as direct unlit material colours. Three-pixel regions are particularly uncertain.',
      samples:result
    },null,2)+'\n')
    assert.deepEqual(result.map(s=>s.source),samples.map(s=>manifest.frames[s[1]].path))
    for(const [i,source] of manifest.frames.entries()){
      const raw=await page.locator('.shots img').nth(i).getAttribute('src')
      assert(Buffer.from(raw.split(',')[1],'base64').equals(fs.readFileSync(source.path)))
    }
    const model=await page.locator('#glb').textContent()
    assert(Buffer.from(model,'base64').equals(fs.readFileSync('White-9.glb')))
    for(const w of [1440,1010,870,800,390,320]){
      await page.setViewportSize({width:w,height:900})
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),w)
    }
    await page.setViewportSize({width:1280,height:960})
    const test=await page.evaluate(()=>[...document.querySelectorAll('a[href^=https]')].map(a=>a.href))
    assert.equal(test.length,8)
    for(const side of ['front','back','side','detail']){
      await page.locator('[data-angle='+side+']').click()
      await page.waitForFunction(side=>document.querySelector('[data-angle='+side+']').getAttribute('aria-pressed')==='true',side)
    }
    assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
    // Two simultaneous renders of the same GLB in the same light.
    await page.setViewportSize({width:1456,height:986})
    await page.setContent(`<!DOCTYPE html><html style="background:#0c151e;color:#ecf3fc;font-family:-apple-system,BlinkMacSystemFont,Arial"><style>
    body{margin:0 34px}header,footer{display:flex;justify-content:space-between;align-items:center;height:113px}
    strong{font-size:40px;letter-spacing:-1.6px}b{color:#72f6cb}
    header span{color:#aabfcd;font:600 17px Menlo;letter-spacing:1px}
    main{display:flex;gap:18px}section{position:relative}
    iframe{display:block;width:685px;height:787px;border:0;border-radius:17px}
    small{position:absolute;left:21px;top:21px;font:600 16px Menlo;letter-spacing:1.3px;background:#0d1a24dd;color:#8bf9d6;padding:10px 15px;border-radius:8px}
    footer{height:86px;color:#b1c8d6;font-size:21px}footer b{font:italic 900 23px Arial}
    </style><header><strong>White <b>#9</b> &nbsp; / &nbsp; Jersey study</strong><span>BEIJING ROYAL FIGHTERS &nbsp; · &nbsp; 2023–24</span></header>
    <main><section><iframe src="${url}"></iframe><small>FRONT</small></section><section><iframe src="${url}"></iframe><small>BACK</small></section></main>
    <footer><span>3D material study &nbsp; · &nbsp; Approximate cut and graphics</span><b>ASTRA &nbsp;COURT</b></footer></html>`)
    const frames=page.frames().slice(1)
    assert.equal(frames.length,2)
    for(const [i,f] of frames.entries()){
      await f.waitForFunction(()=>window.viewerReady)
      await f.addStyleTag({content:'body,main,.study,.studio,.field {display:block!important;width:100vw!important;height:100vh!important;padding:0!important;margin:0!important;max-width:none!important;border:0!important;border-radius:0!important;overflow:hidden!important} header,.intro,.capture,nav,.field .tag,.hint,.below,.sources{display:none!important}'})
      await f.evaluate(i=>document.querySelector('[data-angle='+(i?'back':'front')+']').click(),i)
      await f.waitForFunction(()=>document.querySelector('canvas').height===787)
      await f.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    }
    await page.screenshot({path:'White-9-preview.png'})
    assert.deepEqual(errors,[])
    console.log('PASS · six viewport widths, four button states, four identical crops, exact embedded GLB, offline render, 12 colour samples, two model views.')
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
