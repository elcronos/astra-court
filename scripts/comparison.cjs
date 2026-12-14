// Capture actual WebGL frames at the same time, lens and viewport on both
// paths. Hide viewer chrome for comparisons, including the layer caption.
'use strict'
const {once} = require('node:events')
const path = require('node:path')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {chromium} = require('playwright')
const {createServer} = require('./serve.cjs')

const output = path.resolve(__dirname, '../docs/comparison')
const shots = require('../src/Astra-Lab/comparisons.json')
async function main() {
  const server = createServer().listen(0,'127.0.0.1')
  let browser
  try {
    await once(server,'listening')
    const root = 'http://127.0.0.1:' + server.address().port + '/lab/?'
    fs.mkdirSync(output,{recursive:true})
    browser = await chromium.launch({channel:process.env.ASTRA_BROWSER_CHANNEL})
    for(const {id:name,frame,layer,yaw,pitch,zoom,pan} of shots) {
      const photo=layer==='capture'
      const query=new URLSearchParams({t:(frame/25).toFixed(2),view:photo?'court':'player',
        ...(photo?{}:{player:9}),yaw,pitch,zoom,pan}).toString()
      if(process.argv.length>2 && !process.argv.slice(2).includes(name))continue
      const errors = []
      for(const variant of photo?['standard','native']:['rigged','fitted']){
        const page = await browser.newPage({viewport:{width:440,height:930},deviceScaleFactor:2,isMobile:true,hasTouch:true})
        page.on('pageerror',e=>errors.push(String(e)))
        await page.addInitScript(()=>{window.astraAuthor=api=>{window.probe=api}})
        const url=root+query+(photo?'&layer=capture&detail=':'&layer=')+variant
        await page.goto(url,{waitUntil:'domcontentloaded'})
        await page.locator('#status').waitFor({state:'hidden'})
        await page.addStyleTag({content:'main > :not(canvas):not(video){visibility:hidden!important}'})
        if(photo){
          await page.waitForFunction(()=>window.probe?.stream.detailed)
          assert.equal(await page.evaluate(()=>probe.stream.nativeDetail),variant==='native')
        }else{
          await page.waitForFunction(fixed=>{
            const a=window.probe?.loadModel(0)
            return a?.group.visible && a.fixed===fixed && a.detailed===fixed
          },variant==='fitted')
          await page.evaluate(async()=>{await probe.loadModel(0).ready})
        }
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
        assert.equal(await page.evaluate(()=>probe.renderer.getContext().getError()),0)
        await page.locator('main').screenshot({path:path.join(output,name+'-'+variant+'.png')})
        console.log(name,variant,url.substring(root.length))
        await page.close()
      }
      assert.deepEqual(errors,[])
    }
  }finally{
    await browser?.close()
    server.close()
    server.closeAllConnections()
  }
}
main().catch(error=>{console.error(error);process.exitCode=1})
