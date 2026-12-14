import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

// The lights travel around the garment with the viewer. Both printed panels
// get the same studio exposure, even when inspecting the inside of the collar.
function studio(scene, renderer) {
  const stand = new T.Group()
  stand.position.y = 0.38
  const key = new T.DirectionalLight(0xfffaf4, 1.95)
  key.position.set(-1.56, 1.76, 1.86)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, {left:-0.55, right:0.55, top:0.55, bottom:-0.55, near:2, far:4})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.normalBias = 0.0014
  key.shadow.bias = -0.00015
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const fill = new T.DirectionalLight(0xd9e9ff, 0.47)
  fill.position.set(1.5, 0.25, 1)
  const rim = new T.DirectionalLight(0xe3f5ff, 1.45)
  rim.position.set(1.25, 0.85, -2)
  stand.add(key, key.target, fill, fill.target, rim, rim.target)
  scene.add(stand, new T.HemisphereLight(0xf6fbff, 0xe4e0de, 1.8))

  const surface = document.createElement('canvas')
  surface.width = surface.height = 128
  const c = surface.getContext('2d')
  const fade = c.createRadialGradient(64,64,0,64,64,64)
  fade.addColorStop(0, 'rgba(0,0,0,0.67)')
  fade.addColorStop(0.6, 'rgba(0,0,0,0.36)')
  fade.addColorStop(1, 'rgba(0,0,0,0)')
  c.fillStyle = fade
  c.fillRect(0,0,128,128)
  const shadow = new T.Mesh(new T.PlaneGeometry(0.84,0.54),
    new T.MeshBasicMaterial({map:new T.CanvasTexture(surface), transparent:true, depthWrite:false}))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.007
  scene.add(shadow)
  return stand
}

async function init() {
  const host = document.getElementById('viewport')
  const bytes = atob(document.getElementById('glb').textContent)
  const data = new Uint8Array(bytes.length)
  for (let i=0; i<data.length; i++) data[i] = bytes.charCodeAt(i)
  const {scene:jersey} = await new GLTFLoader().parseAsync(data.buffer, '')
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(32, 1, 0.025, 12)
  const renderer = new T.WebGLRenderer({alpha:true, antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2.5))
  const canvas = renderer.domElement
  Object.assign(canvas.style, {width:'100%', height:'100%', display:'block', cursor:'grab'})
  canvas.setAttribute('aria-label', '3D jersey. Drag to rotate, scroll or pinch to zoom. Use arrow keys and plus or minus on the keyboard.')
  canvas.tabIndex = 0
  host.appendChild(canvas)
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  jersey.traverse(part => {
    if (!part.isMesh) return
    part.castShadow = part.receiveShadow = true
    for (const material of [part.material].flat()) {
      material.shadowSide = T.DoubleSide
      for (const map of [material.map, material.normalMap, material.roughnessMap]) {
        if (map) map.anisotropy = anisotropy
      }
    }
  })
  scene.add(jersey)
  const stand = studio(scene, renderer)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.minPolarAngle = 0.36
  controls.maxPolarAngle = Math.PI - 0.36
  controls.minDistance = 0.45
  controls.rotateSpeed = 0.77
  const buttons = document.querySelectorAll('[data-angle]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const presets = {
    front: {yaw:0.115, pitch:0.055, height:0.38, scale:1},
    side: {yaw:Math.PI/2, pitch:0.045, height:0.38, scale:1},
    back: {yaw:Math.PI, pitch:0.045, height:0.38, scale:1},
    detail: {yaw:-0.10, pitch:0.03, height:0.32, scale:0.48}
  }
  let fit, move, frame
  function apply({yaw, pitch, height, scale}) {
    controls.target.set(0,height,0)
    camera.position.setFromSphericalCoords(scale * fit, Math.PI/2 - pitch, yaw).add(controls.target)
    controls.update()
  }
  function pose() {
    return {yaw:controls.getAzimuthalAngle(), pitch:Math.PI/2-controls.getPolarAngle(),
      height:controls.target.y, scale:controls.getDistance()/fit}
  }
  function mark(view) {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.angle === view))
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function draw(now) {
    if (move) {
      const {from, to, start} = move
      const t = T.MathUtils.clamp((now-start)/420, 0, 1)
      const state = {}
      for (const key in to) state[key] = T.MathUtils.lerp(from[key], to[key], t*t*(3-2*t))
      apply(state)
      if (t === 1) move = null
    }
    stand.rotation.y = controls.getAzimuthalAngle()
    renderer.render(scene, camera)
    window.viewerReady = true
    frame = null
    if (move) request()
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    const state = fit ? pose() : presets.front
    renderer.setSize(w, h, false)
    camera.aspect = w/h
    camera.updateProjectionMatrix()
    // Keep zoom relative to the fitted jersey when changing device orientation.
    fit = 0.11 + Math.max(0.77/0.83, 0.52/(camera.aspect*0.85)) / (2*Math.tan(16*Math.PI/180))
    controls.maxDistance = 2 * fit
    apply(state)
    request()
  }
  function manual() {
    move = null
    mark(null)
  }
  controls.addEventListener('start', () => { manual(); canvas.style.cursor = 'grabbing' })
  controls.addEventListener('end', () => { canvas.style.cursor = 'grab' })
  controls.addEventListener('change', request)
  canvas.addEventListener('webglcontextrestored', request)
  canvas.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    const p = pose()
    switch (event.key) {
      case 'ArrowLeft': p.yaw -= 0.16; break
      case 'ArrowRight': p.yaw += 0.16; break
      case 'ArrowUp': p.pitch += 0.09; break
      case 'ArrowDown': p.pitch -= 0.09; break
      case '+': case '=': p.scale /= 1.12; break
      case '-': p.scale *= 1.12; break
      default: return
    }
    event.preventDefault()
    manual()
    apply(p)
  })
  for (const button of buttons) button.addEventListener('click', () => {
    const view = button.dataset.angle
    if (!fit || !presets[view]) return
    const from = pose(), to = {...presets[view]}
    const delta = to.yaw - from.yaw
    to.yaw = from.yaw + Math.atan2(Math.sin(delta), Math.cos(delta))
    mark(view)
    if (reduced.matches) {
      move = null
      apply(to)
    } else {
      move = {from,to,start:performance.now()}
    }
    request()
  })
  mark('front')
  resize()
  new ResizeObserver(resize).observe(host)
}

window.viewerReady = false
init().catch(error => {
  console.error('Could not load the jersey.', error)
  document.getElementById('error').hidden = false
})
