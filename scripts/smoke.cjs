'use strict'

const assert = require('node:assert/strict')
const { once } = require('node:events')
const { chromium } = require('playwright')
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
    await tap('Capture')
    await page.waitForFunction(() => __probe.models[0].visible && !__probe.loadModel(0).group.visible)
    await check('Lab rig and return to capture')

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
    browser = await chromium.launch({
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
