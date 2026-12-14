// All players share one RGBA WebP. No dependence on the page's working URL.
let fusionAtlasState
function registerFusion(T,material,k) {
  if (!fusionAtlasState) {
    const placeholder=new T.DataTexture(new Uint8Array(4),1,1)
    placeholder.needsUpdate=true
    fusionAtlasState={value:placeholder}
    const atlas=new T.TextureLoader().load(new URL('fusion/atlas.webp',location.href).href,t=>{
      fusionAtlasState.value=t
      placeholder.dispose()
      window.dispatchEvent(new Event('fusionready'))
    },undefined,()=>console.warn('Body atlas unavailable; using camera observations only.'))
    atlas.flipY=false
    atlas.colorSpace=T.NoColorSpace
    atlas.generateMipmaps=false
    atlas.minFilter=atlas.magFilter=T.LinearFilter
  }
  const joints=Array.from({length:17},()=>new T.Vector3())
  const ready={value:0}
  Object.assign(material.uniforms,{fusionAtlas:fusionAtlasState,fusionReady:ready,fusionRow:{value:k},fusionJoints:{value:joints}})
  material.fragmentShader=material.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,s=>`__FUSION_GLSL__\n`+s)
  material.needsUpdate=true
  return pose=>{
    if (!pose || pose.length!==17 ||
        pose.some(p=>!p||!Number.isFinite(p.x+p.y+p.z)) ||
        pose[5].distanceToSquared(pose[6])<.0025 ||
        pose[5].distanceToSquared(pose[11])<.025) {
      ready.value=0
      return
    }
    for(let j=0;j<17;j++)joints[j].copy(pose[j])
    ready.value=1
  }
}
