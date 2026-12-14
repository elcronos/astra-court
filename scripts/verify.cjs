'use strict'

const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const { gunzipSync } = require('node:zlib')

const root = path.resolve(__dirname, '..')
const stage = path.join(root, 'src/Astra-Court/site')
const read = name => fs.readFileSync(path.join(stage, name))
const manifest = path.join(__dirname, 'assets.sha256')
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const frames = 700
const players = 10
const projectionBytes = players * 12 * 9 * 4
const generated = ['worker.js', 'app.js', 'lab/app.js', 'lab/index.html', 'lab/design.css', 'data/tracks.bin']

function checkBuild() {
  assert(fs.existsSync(path.join(stage, '.astra-build')), 'Run npm run build before npm test')
  for (const name of [...generated, 'index.html', 'design.css', 'white-9/index.html',
    'pose-study/index.html', 'lab/validation/index.html', 'lab/bench/index.html']) {
    assert(read(name).equals(fs.readFileSync(path.join(root, name))),
      name + ' differs between build and deployment. Check changes before running npm run sync.')
  }
  console.log('Viewer, lab, worker and camera tracks match deployment.')
}

// Keep the immutable payload separate from frequently rebuilt JS, HTML and CSS.
// sha256sum -c scripts/assets.sha256 also checks these files without Node.
function checkAssets() {
  const files = fs.readdirSync(stage, {recursive: true, encoding: 'utf8'})
    .map(name => name.split(path.sep).join('/'))
    .filter(name => /\.(bin|glb|json|webp|png|jpg|svg|mp4|pdf)$/.test(name) && !generated.includes(name))
    .sort()
  const records = files.map(name => {
    const bytes = read(name)
    assert(bytes.length && bytes.equals(fs.readFileSync(path.join(root, name))), 'Empty or stale asset ' + name)
    return hash(bytes) + '  ' + name
  })
  if (process.argv.includes('--refresh-assets')) {
    fs.writeFileSync(manifest, records.join('\n') + '\n')
    console.log('Updated scripts/assets.sha256. Review the diff before committing.')
  } else {
    const expected = fs.readFileSync(manifest, 'utf8').trimEnd().split(/\r?\n/)
    assert.equal(records.length, expected.length, 'Asset count has changed')
    records.forEach((record, i) => assert.equal(record, expected[i], 'Asset integrity error in ' + files[i]))
  }
  console.log('SHA-256 verified for ' + records.length + ' runtime assets.')
}

function checkPose(scene) {
  const source = require('../src/depth/long-replay.json')
  assert.deepEqual(scene.numbers, source.numbers)
  assert.equal(new Set(scene.numbers).size, players)
  assert.equal(scene.stations.length, 12)
  const poses = read('lab/poses.bin')
  const support = read('lab/support.bin')
  assert.equal(poses.length, frames * players * 17 * 3 * 2)
  assert.equal(support.length, frames * players)
  assert.equal(read('data/tracks.bin').length, frames * (3 + players * 6) * 2)
  let pos = 0
  for (let n = 0; n < frames; n++) {
    assert.equal(source.pose[n].length, players)
    assert.equal(source.ball[n].length, 3)
    assert(source.ball[n].every(Number.isFinite))
    for (let k = 0; k < players; k++) {
      const count = support[n * players + k]
      assert(count <= scene.stations.length && count === source.support[n][k], 'Camera support mismatch at ' + n)
      assert.equal(source.pose[n][k].length, 17)
      for (const xyz of source.pose[n][k]) {
        assert.equal(xyz.length, 3)
        for (const v of xyz) {
          assert.equal(poses.readInt16LE(pos), v, 'Pose mismatch at frame ' + n + ', player ' + k)
          pos += 2
        }
      }
    }
  }
  console.log('Matched 7,000 poses and camera support counts to the source tracks.')
}

function checkAtlas(bytes, width, height) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF')
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length)
  assert.equal(bytes.toString('ascii', 8, 16), 'WEBPVP8X')
  assert(bytes[20] & 16, 'Atlas missing alpha channel')
  assert.equal(bytes.readUIntLE(24, 3) + 1, width)
  assert.equal(bytes.readUIntLE(27, 3) + 1, height)
}

// Each player starts with 3 float32 coordinates and a uint16 vertex count.
// A vertex is a variable-length cell delta followed by 6 attribute bytes.
function counts(bytes, offset = 0) {
  const vertices = []
  for (let k = 0; k < players; k++) {
    const count = bytes.readUInt16LE(offset + 12)
    assert(count > 0 && count <= 30000)
    vertices.push(count)
    offset += 14
    for (let i = 0; i < count; i++) {
      while (bytes[offset++] & 128) {}
      offset += 6
    }
  }
  assert.equal(offset, bytes.length)
  return vertices
}

function checkFrame(n, motion, special) {
  const sizes = counts(motion)
  if (special) {
    assert.deepEqual(counts(read('data/' + n + '.bin'), projectionBytes), special.counts)
    for (let k = 0; k < players; k++) {
      const name = 'data/' + n + '-' + k
      checkAtlas(read(name + '.webp'), 640, 1152)
      checkAtlas(read(name + '-hd.webp'), 1280, 2304)
    }
    return
  }
  const packet = read('detail/' + n + '.bin')
  const end = 4 + packet.readUInt32LE(0)
  const data = gunzipSync(packet.subarray(4, end))
  let offset = projectionBytes
  for (const count of sizes) {
    assert.equal(data.readUInt16LE(offset), count, 'Detail and motion meshes disagree')
    offset += 2 + count * 2
  }
  assert.equal(offset, data.length)
  checkAtlas(packet.subarray(end), 1800, 2304)
}

async function verify() {
  checkBuild()
  const scene = JSON.parse(read('data/scene.json'))
  checkPose(scene)
  const moments = new Map(scene.moments.map(m => [m.n, m]))
  assert.deepEqual([...moments.keys()], [170, 475])
  // Exercise the actual browser decoder without needing all the camera originals.
  const unpack = new Function('self', read('worker.js') + '\nreturn unpackMotion')({})
  for (let id = 0; id < frames / 10; id++) {
    const packet = await unpack(read('motion/' + id + '.bin'))
    assert.equal(packet.length, 10)
    packet.forEach((bytes, i) => {
      const n = id * 10 + i
      try {
        checkFrame(n, Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), moments.get(n))
      } catch (cause) {
        throw new Error('Frame ' + n + ' failed verification', { cause })
      }
    })
  }
  console.log('Decoded 70 packets covering 700 frames, 698 detail atlases and 2 enhanced moments.')
  checkAssets()
}

verify().catch(error => { console.error(error); process.exitCode = 1 })
