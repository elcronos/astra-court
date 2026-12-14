// White #9 baseline. Output world-space metres in COCO joint order 5–16.
// node rig.cjs > cache/rig.json
const assert = require('node:assert/strict')
const fs = require('node:fs')
const Module = require('node:module')
const path = require('node:path')
const {gunzipSync} = require('node:zlib')
const modules = process.env.ASTRA_MODULES || path.resolve(__dirname, '../../../node_modules')
const T = require(path.join(modules, 'three'))
const {buildSync} = require(path.join(modules, 'esbuild'))

// Load the live solver exactly as in check-grip.cjs, without drawing or fetching textures.
const code = buildSync({
  stdin: {contents: "export {makeAthlete} from '../player.js'", resolveDir: __dirname},
  platform: 'node', bundle: true, write: false, target: 'es2020', external: ['three']
})
const lab = new Module('rig', module)
lab.paths = [modules, ...module.paths]
lab._compile(code.outputFiles[0].text, 'player.cjs')
global.location = {href: 'https://example.org/lab/'}
T.TextureLoader.prototype.load = function(src, done) {
  const texture = new T.Texture()
  done(texture)
  return texture
}
const site = path.resolve(__dirname, '../../Astra-Court/site')
const read = file => fs.readFileSync(path.join(site, file))
const mesh = JSON.parse(gunzipSync(read('lab/athlete.bin')))
const player = lab.exports.makeAthlete({mesh, map: new T.Texture(), relief: new T.Texture()}, 0, new T.Scene())
const poses = read('lab/poses.bin')
const tracks = read('data/tracks.bin')
const frames = 700
assert.equal(poses.length, frames * 10 * 17 * 3 * 2)
assert.equal(tracks.length, frames * 63 * 2)
const metres = (buf, start) => new T.Vector3().fromArray(
  [0, 1, 2].map(i => buf.readInt16LE((start + i) * 2) * .001)
)
const names = ['arm', 'fore', 'hand', 'thigh', 'shin', 'ankle'].flatMap(key => [key + '.L', key + '.R'])
const output = Array.from({length: frames}, (_, n) => {
  const input = Array.from({length: 17}, (_, j) => metres(poses, (n * 10 * 17 + j) * 3))
  player.update(input, metres(tracks, n * 63))
  player.group.updateMatrixWorld(true)
  return names.map(name => {
    const xyz = player.bones[name].getWorldPosition(new T.Vector3()).toArray()
    assert(xyz.every(Number.isFinite), 'Invalid ' + name + ' at frame ' + n)
    return xyz
  })
})
process.stdout.write(JSON.stringify(output) + '\n')
