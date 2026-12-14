// Test the actual offline package, including scene uploads, loaded video and controls.
// node world/smoke.cjs [output-directory]
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')
const { chromium } = require(require.resolve('playwright', { paths: [
  __dirname, process.cwd(), process.env.ASTRA_MODULES || require('node:path').resolve(__dirname,'../../node_modules'),
]}))

function checkFrameData() {
  for (let n=0; n<700; n++) {
    const text=fs.readFileSync(path.join(__dirname,'frames-hq',n+'.js'),'utf8')
    const [prefix,encoded,,projection,,picture]=text.split('"')
    assert.equal(prefix,'astraFrame('+n+',')
    assert.equal(Buffer.from(projection,'base64').length,13*12*9*4)
    assert.ok(picture.startsWith('/9j/'),'Missing JPEG '+n)
    const mesh=Buffer.from(encoded,'base64')
    let i=0
    for (let k=0; k<13; k++) {
      const count=mesh.readUInt16LE(i+12)
      assert.ok(count>0 && count<=30000,'Invalid mesh '+k+' frame '+n)
      i+=14
      for(let j=0;j<count;j++) {
        while (mesh[i++]&128) {} // Skip variable-length cell index.
        i+=6
      }
    }
    assert.equal(i,mesh.length,'Unexpected data after the 13 meshes at frame '+n)
  }
  console.log('PASS 700 chunks with 10 players, 3 officials and 12 projection matrices per player')
}

async function checkBrightness(page,file) {
  await page.goto(pathToFileURL(file).href+'?capture')
  await page.waitForFunction(()=>!!window.renderStudy)
  for (const lens of ['0','1']) {
    if(lens==='1')await page.selectOption('#source',lens)
    await page.locator('#loading').waitFor({state:'hidden'})
    const values=await page.evaluate(async()=>{
      const canvas=document.createElement('canvas')
      canvas.width=1280
      canvas.height=720
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      const read=async progress=>{
        const image=new Image()
        image.src='data:image/jpeg;base64,'+await window.renderStudy({camera:'entry',progress,frame:195})
        await image.decode()
        ctx.drawImage(image,0,0)
        return ctx.getImageData(0,0,1280,720).data
      }
      const reference=await read(0)
      const projected=await read(.00001)
      let sum=0,error=0,orig=0
      for(let i=0;i<reference.length;i++)if(i%4!==3){
        const d=projected[i]-reference[i]
        error+=Math.abs(d)
        sum+=d
        orig+=reference[i]
      }
      const count=1280*720*3
      return {mean:orig/count,shift:sum/count,absolute:error/count}
    })
    assert.ok(values.mean>30 && values.mean<230)
    assert.ok(Math.abs(values.shift)<3 && values.absolute<6,'Unexpected flash or alignment shift on lens '+lens+' '+JSON.stringify(values))
    console.log('PASS near-lens projection error (8-bit RGB), source '+lens,values)
  }
}

async function run() {
  checkFrameData()
  const out = path.resolve(process.argv[2] || '/tmp/world-verifier')
  fs.mkdirSync(out, { recursive: true })
  const browser = await chromium.launch({channel:'chrome',headless:true,
    args:['--use-angle=metal','--ignore-gpu-blocklist','--enable-webgl']})
  try {
    const page = await browser.newPage({ viewport: { width: 1240, height: 840 }, offline: true })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text().slice(0,500)) })
    page.on('requestfailed', req => {
      if (/\/frames-hq\//.test(req.url())) errors.push(req.url() + ' failed')
    })
    const el = id => page.locator('#' + id)
    const click = id => el(id).click()
    const choose = (id,value) => el(id).selectOption(String(value))
    const shot = async name => el('stage').screenshot({ path: path.join(out, name+'.jpg'), quality:92 })
    const status = text => page.waitForFunction(s => document.getElementById('status').textContent.includes(s),text)
    const state = () => page.evaluate(()=>{
      const val = id => document.getElementById(id).value
      const v = document.getElementById('video')
      return { time: v.currentTime, frame:+val('time'), blend:+val('blend'), opacity:+v.style.opacity,
        source:val('source'), duration:v.duration, paused:v.paused, speed:v.playbackRate }
    })
    const seek = async n => {
      await page.waitForFunction(n => {
        const v = document.getElementById('video')
        return !v.seeking && v.readyState>=2 && Math.abs(v.currentTime*25-n)<.1 && +document.getElementById('time').value===n
      },n)
    }
    const scrub = async (id,pct) => {
      const b = await el(id).boundingBox()
      await page.mouse.click(b.x+2+(b.width-4)*pct,b.y+b.height/2)
    }
    const settle = (fromSource=false) => page.waitForTimeout(fromSource ? 1820 : 980)
    const checkOpening = async name => {
      await page.waitForFunction(()=>{
        const v=document.getElementById('video')
        return !v.paused && !v.seeking && v.currentTime>=5.8 && v.currentTime<7.8 && +v.style.opacity===1
      })
      const initial=await state()
      assert.equal(initial.duration,28)
      assert.equal(initial.speed,1)
      assert.equal(initial.blend,0)
      const opening=await shot(name)
      await page.waitForFunction(t=>document.getElementById('video').currentTime>t+.2,initial.time)
      await seek(195)
      await page.waitForFunction(()=>+document.getElementById('blend').value>3)
      const hold=await state()
      assert.ok(hold.paused && hold.frame===195 && hold.blend<100,'Expected frozen release during travel')
      await status('ABOVE THE PLAY')
      await seek(195)
      assert.equal((await state()).opacity,0)
      return opening
    }
    const file = path.resolve(__dirname,'../Astra-World.html')
    await page.goto(pathToFileURL(file).href)
    await el('loading').waitFor({state:'hidden'})
    const start=await checkOpening('opening')
    const end = await shot('arrival')
    assert.ok(!start.equals(end),'Travel should change the image')
    assert.equal((await state()).opacity,0)
    await seek(195)
    console.log('PASS automatic camera travel keeps the selected instant')
    await click('original')
    await status('ORIGINAL VIDEO')
    assert.equal((await state()).opacity,1)
    const original=await shot('original')
    await choose('source',1)
    await el('loading').waitFor({state:'hidden'})
    await seek(195)
    const second=await shot('opposite')
    assert.ok(!second.equals(original),'The opposite source should show a new image')
    await scrub('blend',.5)
    await status('VIDEO → 3D')
    assert.ok(Math.abs((await state()).blend-50)<3)
    await shot('opposite-mid')
    await click('model')
    await status('ABOVE THE PLAY')
    await seek(195)
    console.log('PASS both source videos, opposite lens, scrub halfway, then finish traveling')
    await choose('source',0)
    await el('loading').waitFor({state:'hidden'})
    await seek(195)
    await scrub('time',.7)
    await page.waitForFunction(() => +document.getElementById('time').value>480)
    const pos=(await state()).frame
    assert.ok(Math.abs(pos-490)<7)
    await click('next')
    await seek(pos+1)
    await click('prev')
    await seek(pos)
    await click('wide')
    await status('OVERHEAD')
    await settle(true)
    await shot('overhead')
    await choose('speed','.5')
    await click('play')
    await page.waitForFunction(n=>+document.getElementById('time').value>=n+8,pos)
    await click('play')
    const paused=await state()
    assert.equal(paused.speed,.5)
    assert.ok(paused.paused)
    assert.ok(Math.abs(paused.frame-paused.time*25)<4,'Scene should keep up with the playing video')
    console.log('PASS seek, frame steps, overhead, speed and pause',paused)
    await choose('speed',1)
    await scrub('time',1)
    await seek(699)
    await click('play')
    await page.waitForFunction(() => {
      const n = +document.getElementById('time').value
      return n>2 && n<80
    })
    await click('play')
    await scrub('time',0)
    await seek(0)
    await click('prev')
    await seek(0)
    await choose('moment',1)
    await seek(195)
    console.log('PASS restart from end, boundary and highlight seeks')
    await click('rim')
    await status('RIM')
    await settle()
    await shot('rim')
    await click('free')
    await status('FREE')
    await settle()
    const box=await el('stage').boundingBox()
    const x=box.x+box.width*.5,y=box.y+box.height*.5
    let last=await shot('free')
    const checkMoved = async name => {
      await page.waitForTimeout(150)
      const current=await shot(name)
      assert.ok(!last.equals(current), name+' did not move the view')
      last=current
    }
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+90,y+24,{steps:5})
    await page.mouse.up()
    await checkMoved('orbited')
    await page.mouse.wheel(0,-160)
    await checkMoved('zoomed')
    await page.mouse.down({button:'right'})
    await page.mouse.move(x,y,{steps:3})
    await page.mouse.up({button:'right'})
    await checkMoved('panned')
    await page.keyboard.down('w')
    await page.waitForTimeout(200)
    await page.keyboard.up('w')
    await checkMoved('flown')
    await click('original')
    await status('ORIGINAL VIDEO')
    await seek(195)
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+25,y+5,{steps:4})
    await page.mouse.up()
    await status('FREE')
    assert.equal((await state()).opacity,0)
    await shot('from-video')
    console.log('PASS rim, free rotation, zoom, pan, keyboard flight, return to video and drag from video')
    const people=await el('person').locator('option').allTextContents()
    assert.equal(people.length,10)
    await click('pov')
    for (const [j,name] of people.entries()) {
      if(j)await choose('person',j)
      await status('POV')
      await status(name)
      await settle()
      await seek(195)
      assert.ok((await el('evidence').innerText()).length>0)
      await checkMoved('pov-'+j)
    }
    await choose('person',7)
    await click('follow')
    await status('FOLLOW')
    await status(people[7])
    await settle()
    await shot('follow')
    await choose('moment','court')
    await status('FREE')
    await seek(170)
    await page.waitForTimeout(300)
    await shot('courtside')
    await click('tour')
    await checkOpening('replay')
    console.log('PASS all ten POVs, follow and replay transition')
    for(const [width,height] of [[320,640],[390,844],[565,320],[768,1024],[844,390],[930,810],[1024,751],[1150,700],[1440,900]]){
      await page.setViewportSize({width,height})
      await page.waitForTimeout(100)
      const overflow = await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      assert.equal(overflow,0,'Horizontal overflow at '+width)
      if([390,844].includes(width))await page.screenshot({path:path.join(out,'layout-'+width+'.jpg')})
    }
    await checkBrightness(page,file)
    assert.deepEqual(errors,[])
    console.log('PASS responsive widths, no console errors or missing frame chunks')
  } finally {
    await browser.close()
  }
}
run().catch(err => {console.error(err);process.exitCode=1})
