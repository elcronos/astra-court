'use strict'

const assert = require('node:assert/strict')
const { once } = require('node:events')
const { chromium, webkit } = require('playwright')
const { createServer } = require('./serve.cjs')

async function smoke(base, browser) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true
  })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()) })
  await page.addInitScript(() => {
    globalThis.astraAuthor = api => { globalThis.__probe = api }
  })
  const tap = name => page.getByRole('button', { name, exact: true }).tap()
  async function replay(url, frame) {
    await page.goto(base + url, { waitUntil: 'domcontentloaded' })
    await page.locator('#status').waitFor({ state: 'hidden' })
    assert.equal(await page.locator('#time').inputValue(), String(frame))
  }
  async function check(section) {
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1), section + ' overflows')
    assert.deepEqual(errors, [])
    console.log('Passed', section)
  }

  try {
    await replay('?t=26.68', 667)
    assert.equal(await page.locator('#clock').textContent(), '26.68')
    await tap('Overhead')
    assert.equal(await page.locator('#badge').textContent(), 'Overhead')
    await tap('Navy #20')
    await tap('Follow')
    await tap('POV')
    assert.equal(await page.locator('#badge').textContent(), 'Est. POV · Navy #20')
    await check('Court cameras')

    await replay('lab/?t=14.68&layer=capture', 367)
    await page.waitForFunction(() => window.__probe?.models.length === 10 &&
      __probe.models.every(model => {
        const u = model.material.uniforms
        return model.visible && u.usePhoto.value === 1 && u.frames.value?.image?.width > 0
      }))
    assert.equal(await page.locator('#capture').getAttribute('aria-pressed'), 'true')
    assert(await page.evaluate(() => __probe.stream.nativeDetail))
    await page.locator('#detailSwitch').tap()
    await page.waitForFunction(()=>__probe.stream.detailed && !__probe.stream.nativeDetail)
    assert.match(await page.evaluate(()=>__probe.shareState().url),/detail=standard/)
    await page.locator('#detailSwitch').tap()
    await page.waitForFunction(()=>__probe.stream.nativeDetail)
    await check('Lab capture with all ten player textures')
    await tap('Rigged')
    await tap('White #9')
    await page.evaluate(async () => { await __probe.loadModel(0).ready })
    await page.waitForFunction(() => {
      const player = __probe.loadModel(0)
      return player.group.visible && player.frame === 367 && player.body.isSkinnedMesh &&
        player.body.skeleton.bones.length > 0
    })
    assert.equal(await page.locator('#rigged').getAttribute('aria-pressed'), 'true')
    await tap('Fitted')
    await page.waitForFunction(() => __probe.loadModel(0).fixed && __probe.loadModel(0).detailed)
    await page.evaluate(async () => { await __probe.loadModel(0).ready })
    assert.equal(await page.locator('#time').inputValue(), '367')
    await tap('Hands')
    assert.equal(await page.locator('#fitted').getAttribute('aria-pressed'), 'true')
    assert.match(await page.evaluate(() => __probe.shareState().url), /layer=fitted&hands=1/)
    await tap('Hands')
    await tap('Navy #20')
    await page.waitForFunction(() => __probe.loadModel(7).detailed && !__probe.loadModel(0).detailed)
    await tap('Rigged')
    await page.waitForFunction(() => !__probe.loadModel(7).fixed && !__probe.loadModel(7).detailed)
    await tap('White #9')
    await tap('Capture')
    await page.waitForFunction(() => __probe.models[0].visible && !__probe.loadModel(0).group.visible)
    await check('Lab rig and return to capture')

    const surfaceRequests = []
    page.on('request',r => {if (/\/motion\/|\/detail(-hq)?\//.test(r.url()))surfaceRequests.push(r.url())})
    await replay('lab/?t=26.68&view=player&player=20&layer=fitted', 667)
    await page.waitForFunction(() => window.__probe?.loadModel(7).fixed)
    assert.match(await page.locator('#evidence').textContent(), /Interpolated pose/)
    for (const width of [320,390,650,680,820]) {
      await page.setViewportSize({width,height:844})
      assert(await page.evaluate(() => document.body.scrollWidth<=innerWidth+1 &&
          ['capture','fusion','rigged','fitted','coverage','hands'].every(id => {
             const el=document.getElementById(id),r=el.getBoundingClientRect()
             return r.width>0 && r.right<=innerWidth && el.scrollWidth<=el.clientWidth+1
          })), 'Layer controls at '+width)
    }
    await page.setViewportSize({width:390,height:844})
    await page.locator('#time').press('ArrowRight')
    await page.waitForFunction(() => __probe.loadModel(7).frame===668)
    assert.match(await page.locator('#evidence').textContent(), /views.*Fitted pose/)
    assert.deepEqual(surfaceRequests,[])
    // Fail a pending surface decode after returning to a fully local studio.
    const pending = new Promise(resolve=>{
      page.route('**/motion/66.bin',route=>{resolve(route)},{times:1})
    })
    await tap('Capture')
    const route=await pending
    await tap('Fitted')
    await page.waitForFunction(() => __probe.loadModel(7).fixed && __probe.loadModel(7).detailed)
    await route.fulfill({body:'invalid packet'})
    await page.waitForTimeout(350)
    assert(await page.locator('#busy').isHidden())
    assert(!/interrupted/i.test(await page.locator('#busy').textContent()))
    await tap('Follow')
    await page.waitForFunction(() => __probe.stream.frame===668 && !__probe.loadModel(7).detailed)
    await tap('POV')
    await page.waitForFunction(() => !__probe.loadModel(7).group.visible)
    await tap('Overhead')
    await page.waitForFunction(() => Array.from({length:10},(_,k)=>__probe.loadModel(k))
      .every(a=>a.group.visible && a.fixed && !a.detailed && a.frame===668))
    assert.equal(await page.evaluate(() => __probe.renderer.getContext().getError()),0)
    await check('Fitted on mobile, studio, follow, POV and overhead')

    // A corrupt optional packet must restore the original rig and allow retry.
    await page.route('**/lab/fitted/poses.bin', r=>r.fulfill({body:Buffer.alloc(504000)}),{times:1})
    await replay('lab/?t=6.80&view=player&player=9&layer=fitted', 170)
    await page.waitForFunction(() => document.getElementById('evidence').textContent.includes('Fit unavailable'))
    await tap('Fitted')
    await page.waitForFunction(() => __probe.loadModel(0).fixed)
    await check('Fitted failure recovery')
    await tap('Highlights')
    await page.locator('#comparisons button').filter({hasText:'Forearm'}).tap()
    await page.waitForFunction(()=>__probe.loadModel(0).frame===512 && __probe.loadModel(0).detailed)
    assert.match(await page.evaluate(()=>__probe.shareState().url),/zoom=1.93/)
    await tap('Highlights')
    await page.locator('#comparisons button').filter({hasText:'Navy #20'}).tap()
    await page.waitForFunction(()=>__probe.stream.frame===667 && __probe.stream.nativeDetail)
    await check('Close-up comparisons')
    await page.goto(base + 'pose-study/')
    const moment = page.locator('#moment')
    assert.equal(await moment.inputValue(), '512')
    assert.equal(await moment.locator('option').count(), 13)
    await moment.selectOption('450')
    await page.locator('#model').tap()
    assert.equal(await page.locator('figure.active small').textContent(), 'Model')
    await page.locator('figure.active img').evaluate(img => img.decode())
    await page.locator('#next').tap()
    assert.equal(await moment.inputValue(), '475')
    await page.locator('#joints').tap()
    assert(await page.locator('figure.active svg').isHidden())
    await check('Pose study')
  } catch (error) {
    if (errors.length) console.error(errors)
    throw error
  }
}

async function run() {
  const server = createServer().listen(0, '127.0.0.1')
  let browser
  try {
    await once(server, 'listening')
    const base = 'http://127.0.0.1:' + server.address().port + '/'
    const response = await fetch(base + 'media/replay.mp4', { headers: { Range: 'bytes=0-9' } })
    assert.equal(response.status, 206)
    assert.equal((await response.arrayBuffer()).byteLength, 10)
    browser = process.env.ASTRA_WEBKIT ? await webkit.launch() : await chromium.launch({
      headless: true, channel: process.env.ASTRA_BROWSER_CHANNEL, args: ['--enable-unsafe-swiftshader']
    })
    await smoke(base, browser)
  } finally {
    server.close()
    server.closeAllConnections()
    await browser?.close()
  }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
