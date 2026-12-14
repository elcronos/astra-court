/**
 * Render the local viewer itself at 25 fps, independent of display frame rate.
 *
 *   node world/film.cjs                        # Astra-World-preview.mp4
 *   node world/film.cjs /tmp/preview.mp4       # custom destination
 *   node world/film.cjs --check /tmp/angles    # inspect selected JPEGs
 *   node world/film.cjs --plan                 # timing test without Chrome
 */
'use strict'

const assert = require('node:assert/strict')
const { spawn, execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { once } = require('node:events')

const root = path.resolve(__dirname, '..')
const {fps,length,release,sampleFrames,shot}=require('./sequence.cjs')

function validateTimeline() {
  for (let i=0;i<length;i++) {
    const {frame,progress,pitch,yaw,rise}=shot(i)
    assert.ok(Number.isInteger(frame) && frame>=0 && frame<700)
    assert.ok(0<=progress && progress<=1 && Number.isFinite(pitch+yaw))
    if (i>=50 && i<=225)assert.equal(frame,release)
    if (progress===0)assert.ok(yaw===0 && pitch===0 && rise===0)
    if (i)assert.ok([0,1].includes(frame-shot(i-1).frame))
  }
  for(const [i,n] of [[0,145],[180,195],[281,223],[365,305],[447,387],[495,387],[658,407],[699,448]]){
    assert.equal(shot(i).frame,n)
  }
}

async function capture(page, i) {
  const encoded = await page.evaluate(async options => {
    let timer
    try {
      return await Promise.race([
        window.renderStudy(options),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error('Viewer capture timed out')), 30000)
        }),
      ])
    } finally {
      clearTimeout(timer)
    }
  }, shot(i))
  const jpeg = Buffer.from(encoded, 'base64')
  assert.ok(jpeg.length > 1000 && jpeg.readUInt16BE(0) === 0xffd8 &&
            jpeg.readUInt16BE(jpeg.length - 2) === 0xffd9, 'Invalid JPEG at frame ' + i)
  return jpeg
}

async function encode(page, output) {
  const directory = path.dirname(output)
  const tmp = fs.mkdtempSync(path.join(directory, '.astra-preview-'))
  const partial = path.join(tmp, 'preview.mp4')
  const source = 'Adapted from AVS-VRU Basketball, Long360, Wu et al. ' +
    'https://huggingface.co/datasets/BestWJH/VRU_Basketball ' +
    'CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ ' +
    'Recorded footage and reconstructed geometry. Private research preview.'
  const score=process.env.ASTRA_AUDIO || '/tmp/world/score.wav'
  const audio=fs.existsSync(score) ? ['-i',score,'-c:a','aac','-b:a','192k'] : ['-an']
  const ff = spawn('ffmpeg', [
    '-v', 'error', '-nostdin', '-f', 'image2pipe', '-framerate', String(fps),
    '-vcodec', 'mjpeg', '-i', '-', ...audio, '-c:v', 'libx264', '-threads', '5',
    '-preset', 'medium', '-crf', '15', '-maxrate', '35M', '-bufsize', '50M',
    '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-metadata', 'title=Astra World',
    '-metadata', 'comment=' + source, partial,
  ], { stdio: ['pipe', 'ignore', 'inherit'] })
  let failure
  ff.stdin.on('error', e => { failure = e })
  const closed = once(ff, 'close').catch(e => { failure = e; return [-1] })
  try {
    for (let i = 0; i < length; i++) {
      const jpeg = await capture(page, i)
      if (failure || ff.stdin.destroyed) throw failure || new Error('FFmpeg stopped')
      if (!ff.stdin.write(jpeg)) await once(ff.stdin, 'drain')
      if (i % fps === 0) console.log('Rendered %d / %d frames', i, length)
    }
    ff.stdin.end()
    const [code] = await closed
    if (failure || code !== 0) throw failure || new Error('FFmpeg exit ' + code)
    const [video] = JSON.parse(execFileSync('ffprobe', [
      '-v', 'error', '-select_streams', 'v:0', '-show_entries',
      'stream=codec_name,width,height,nb_frames,r_frame_rate,duration', '-of', 'json', partial,
    ])).streams
    assert.equal(video.codec_name, 'h264')
    assert.equal(video.width, 1920)
    assert.equal(video.height, 1080)
    assert.equal(video.r_frame_rate, '25/1')
    assert.equal(Number(video.nb_frames), length)
    assert.equal(Number(video.duration), length / fps)
    execFileSync('ffmpeg', ['-v', 'error', '-xerror', '-i', partial, '-f', 'null', '-'])
    fs.renameSync(partial, output)
    console.log('Verified', video, output)
  } finally {
    if (ff.exitCode === null) ff.kill()
    await closed
    fs.rmSync(tmp, { recursive: true, force: true })
  }
}

async function main() {
  validateTimeline()
  const args = process.argv.slice(2)
  if (args.includes('--plan')) return console.table(sampleFrames.map(i => ({ i, ...shot(i) })))
  const check = args[0] === '--check'
  const output = path.resolve(check ? (args[1] || '/tmp/world-film-check') :
    (args[0] || path.join(root, 'Astra-World-preview.mp4')))
  if (!check) assert.equal(path.extname(output), '.mp4', 'Expected an MP4 path')
  fs.mkdirSync(check ? output : path.dirname(output), { recursive: true })
  const url = pathToFileURL(path.join(root, 'Astra-World.html'))
  fs.accessSync(url, fs.constants.R_OK)
  url.search = '?capture&width=1920'
  const { chromium } = require(require.resolve('playwright', { paths: [
    __dirname, path.join(root, 'depth'), '/tmp/astra-3d',
  ] }))
  const browser = await chromium.launch({
    channel: 'chrome', headless: true,
    args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist'],
  })
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 720 } })
    page.on('pageerror', e => console.error('Viewer error:', e))
    await page.goto(url.href, { waitUntil: 'load', timeout: 90000 })
    await page.waitForFunction(() => typeof window.renderStudy === 'function', null, { timeout: 60000 })
    if (!check) return await encode(page, output)
    for (const i of sampleFrames) {
      const filename = path.join(output, String(i).padStart(3, '0') + '.jpg')
      fs.writeFileSync(filename, await capture(page, i))
      console.log(filename)
    }
  } finally {
    await browser.close()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
