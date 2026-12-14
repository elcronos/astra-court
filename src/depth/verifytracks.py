import numpy as np,subprocess,json,base64,re,pathlib
html=pathlib.Path("Astra-3D.html").read_text()
clips=json.loads(re.search('id="records" type="application/json">(.*?)</script>',html).group(1))
anchors={
0:[[5.77,10.44],[2.09,2.82],[-1.41,1.50],[-3.43,17.77],[.81,14.34],[-1.43,19.36],[3.19,11.59],[-.97,13.31],[3.1,8.82],[-1.4,5.63]],
280:[[6.86,22.56],[-1.36,16.55],[-2.36,17.53],[4.57,20.07],[.14,20.6],[.13,28.21],[-4.34,21.47],[6.52,27.2],[-.66,16.58],[-2.24,25.78]],
490:[[3.27,4.49],[-5.33,7.98],[-.19,3],[4.51,14.56],[5.89,15.7],[.14,20.64],[-4.33,9.51],[3.96,18.78],[2.26,10.51],[-.79,17.11]],
698:[[-3.79,27.91],[-4.16,20.1],[.15,22.19],[5.38,20.6],[.74,25.2],[-.31,25.81],[-1.43,25.51],[.43,27.22],[.7,23.63],[2.67,24.48]]
}
gz={0:[[-2.02,17.8],[1.28,18.93],[2.2,21.82],[-6.06,19.69],[-5.6,7.2]],178:[[-2.,8.9],[4.,8.6],[6.2,7.4],[-6.7,5.5],[6.6,2.2],[-1.9,6.7],[0,7.1],[3.5,5.3],[1.9,2.2],[-4.5,4.7]]}
for clip,n,refs in zip(clips,[700,250],[anchors,gz]):
 p=np.array(clip['pose'])/1000;b=np.array(clip['ball'])
 assert p.shape==(n,10,17,3) and b.shape==(n,3) and np.isfinite(p).all() and np.isfinite(b).all()
 m=p[:,:,[5,6,11,12]].mean(axis=2)
 print(clip['name'],clip['numbers'])
 for f,coords in refs.items():
  delta=np.linalg.norm(m[f,:len(coords)][:,[0,2]]-coords,axis=-1)
  print(f,delta.round(3),'rms',np.mean(delta**2)**.5)
  assert np.max(delta)<.25, (clip["name"], f, delta)
 for xyz in [m,b,p[:,:,3]]:
  print('max speed m/s',np.linalg.norm(np.diff(xyz,axis=0),axis=-1).max()*25)
 print('ball height',b[:,1].min(),b[:,1].max(),'feet',np.percentile(np.min(p[:,:,[15,16],1],axis=-1),[0,50,95,99,100]))
 for c in clip['cameras']:
  data=base64.b64decode(c['video'])
  info=json.loads(subprocess.run(['ffprobe','-v','warning','-i','pipe:0','-show_entries','stream=width,height,r_frame_rate,duration,nb_frames','-of','json'],input=data,stdout=subprocess.PIPE,check=True).stdout)['streams'][0]
  print(c['id'],info)
  assert int(info['nb_frames'])==n and float(info['duration'])==n/25 and info['r_frame_rate']=='25/1'
