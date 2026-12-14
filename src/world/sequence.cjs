const fps = 25
const length = 28 * fps
const release = 195
const sampleFrames = [0,50,78,100,118,140,165,180,210,225,244,266,281,287,307,333,365,399,416,432,447,467,495,528,555,576,595,612,629,638,658,699]

// Half-cosine eases have zero velocity at the endpoints. Overlap the orbit
// with the approach and exit, and settle at the recorded lens before resuming.
function ease(i, start, end) {
  const u = Math.max(0, Math.min(1, (i - start) / (end - start)))
  return (1 - Math.cos(u * Math.PI)) / 2
}

function shot(i) {
  // A single continuous possession-to-possession shot. The two pauses
  // are real game instants. Every sample uses the same interactive renderer.
  const frame = i<50 ? 145+i :
    i<=225 ? release :
    i<=285 ? release+Math.floor((i-225)/2) :
    i<=447 ? 225+i-285 :
    i<=638 ? 387 : 387+i-638
  const progress = ease(i,55,180)*(1-ease(i,495,638))
  const rise = ease(i,280,365)*(1-ease(i,400,495))
  const arc = ease(i,154,238)*(1-ease(i,306,359))
  return {
    frame,camera:'entry',progress,rise,yaw:-.74*arc,pitch:-.084*arc
  }
}

module.exports={fps,length,release,sampleFrames,shot}
