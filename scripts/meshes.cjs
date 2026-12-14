'use strict'

const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const source = path.resolve(__dirname, '../src/Astra-Court/processing')
const env = { ...process.env }
const tools = '/Library/Developer/CommandLineTools'
if (process.platform === 'darwin' && !env.DEVELOPER_DIR && fs.existsSync(tools)) {
  env.DEVELOPER_DIR = tools
}

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'astra-meshes-'))
try {
  const compilers = ['astra-mask-geo', 'astra-team-geo'].map(name => {
    const folder = path.join(source, name)
    const program = path.join(temp, name)
    execFileSync('clang++', ['-O3', '-std=c++17', path.join(folder, 'segment.cpp'), '-o', program],
      { env, cwd: temp, stdio: 'inherit' })
    return { folder, program }
  })

  for (const frame of ['170', '475']) {
    for (let slot = 0; slot < 10; slot++) {
      // The White #9 prototype takes trim and bias directly after the frame number.
      const { folder, program } = compilers[slot === 0 ? 0 : 1]
      const id = slot === 0 ? frame : frame + '-' + slot
      const args = slot === 0 ? [frame, '.085', '1'] : [frame, String(slot)]
      const maskPath = slot === 0 ? 'astra-seg/mask' + id : 'astra-team-seg/' + id
      const mask = fs.readFileSync(path.join(source, maskPath + '.bin'))
      assert.equal(mask.length, 12 * 160 * 384, 'Unexpected mask size for ' + id)
      const packet = fs.readFileSync(path.join(folder, 'frame' + id + '.dat'))
      const result = execFileSync(program, args, { cwd: temp, input: Buffer.concat([packet, mask]) })
      const expected = fs.readFileSync(path.join(folder, id + '.bin'))
      assert(result.equals(expected), 'Mesh ' + id + ' differs from the published bytes')
    }
    console.log('Frame %s matched all ten published meshes byte for byte', frame)
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
