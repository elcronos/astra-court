// Build an offline report. Keep source crops pixel-aligned with the projections.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(path.resolve(__dirname, name))
const report = JSON.parse(read('metrics.json'))
const sequence = JSON.parse(read('sequence.json'))
const body = JSON.parse(read('skeleton.json'))
assert.equal(sequence.camera, 1)
assert.equal(sequence.frameCoverage.retained, sequence.overall.frames)
assert.equal(Object.values(sequence.frameCoverage).reduce((a,b) => a+b), body.sampleCount)
assert.equal(sequence.secondsHalfOpen['24-28'].frames, 0)
report.scan = {...sequence.overall, screened:body.sampleCount, shapeFrames:body.shapeFramesWithAtLeast8Cameras}
const stress = new Set([167,512,555,642])
const image = (path, w, h) => {
  const png = read(path)
  assert.equal(png.toString('ascii', 1, 4), 'PNG', path)
  assert.equal(png.readUInt32BE(16), w, path)
  assert.equal(png.readUInt32BE(20), h, path)
  return 'data:image/png;base64,' + png.toString('base64')
}
assert.equal(new Set(report.samples.map(s => s.n)).size, 13)
report.samples.sort((a,b) => a.n - b.n)
for (const s of report.samples) {
  const {n,w,h} = s
  s.stress = stress.has(n)
  assert.equal(s.points.filter(p => p[2] >= 0.50).length, s.count)
  for (const name of ['points','rig','fit']) {
    assert.equal(s[name].length, 12)
    assert(s[name].flat().every(Number.isFinite))
  }
  const root = s.stress ? 'cache' : '../validation/cache'
  s.sensor = image(root + '/sensor-' + n + '.png', w, h)
  s.model = image('cache/model-' + n + '.png', w, h)
}
const html = read('template.html').toString().replace('/*REPORT*/', () => JSON.stringify(report).replace(/</g, '\\u003c'))
fs.writeFileSync(path.resolve(__dirname, 'White-9.html'), html)
console.log('White-9.html', Buffer.byteLength(html), 'bytes')
