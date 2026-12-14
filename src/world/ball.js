function createBall(THREE,scene){
  const T=THREE,ball=new T.Group();
  scene.add(ball);
  // Pebbled leather, reduced contrast at the poles of the spherical UVs.
  const w=1024, h=512, height=new Uint8Array(w*h), albedo=new Uint8Array(w*h*4)
  let seed=183
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=x+y*w, dx=((x+2*(Math.floor(y/4)%2))%4-1.5),dy=y%4-1.5
    const grain=1-Math.min(1,.21*(dx*dx+dy*dy))
    const dot=(grain*.84+.16*noise())*Math.sin(Math.PI*y/h)
    const stain=.917+.16*dot+.07*(noise()-.5)+.03*Math.cos(20*Math.PI*x/w)
    height[i]=dot*255
    albedo.set([221*stain,100*stain,42*stain,255],i*4)
  }
  const pebbles=new T.DataTexture(height,w,h,T.RedFormat),map=new T.DataTexture(albedo,w,h)
  map.colorSpace=T.SRGBColorSpace
  for(const t of [map,pebbles]){
    t.wrapS=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
    t.generateMipmaps=true;t.needsUpdate=true
  }
  const leather=new T.MeshStandardMaterial({map,bumpMap:pebbles,bumpScale:.21,roughness:.64});
  ball.add(new T.Mesh(new T.SphereGeometry(.1195,44,28),leather));
  const rubber=new T.MeshStandardMaterial({color:0x291914});
  for (let j=0;j<4;j++){
    const pts=[];
    for(let i=0;i<96;i++){
      const a=i*Math.PI/48,c=Math.cos(a),s=Math.sin(a);
      const phi=(j===2?1:-1)*(.83-.49*c*c);
      const v=j===0?[c,s,0]:j===1?[0,c,s]:[Math.cos(phi)*c,Math.cos(phi)*s,Math.sin(phi)];
      pts.push(new T.Vector3(...v).multiplyScalar(.119));
    }
    ball.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),96,.0026,6,true),rubber));
  }
  return ball;
}
