"""Compute fixed lens projection and White 9 crops without reading target pixels."""
import sys, json, pathlib, numpy as np
root=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(root.parents[1]/'depth'))
import geometry as g
g.load_long()
i=1
assert i not in range(0,36,3)
poses=np.asarray(json.loads((root.parents[1]/'depth/long-replay.json').read_text())['pose'],dtype=float)*.001
eye=g.court(g.C[i])
basis=g.R[i]@np.linalg.inv(g.M)
params={'camera':i,'origin':eye.tolist(),'intrinsic':g.K[i].tolist(),'dist':g.dist[i].tolist(),'basis':basis.tolist(),'samples':[]}
for n in sorted([170,475]+list(range(50,700,100))):
 q=poses[n,0]
 pin=g.pin(i,q)
 # Frame by tracked joints and a metric margin; no image-space registration.
 met=np.linalg.norm(g.pin(i,q[[5]]+np.array([0,1.,0]))-pin[5])
 mid=(pin.min(0)+pin.max(0))/2
 w=4*round(max(1.46*met,np.ptp(pin[:,0])+.64*met,np.ptp(pin[:,1])*.68+.52*met)/4)
 h=w*3//2
 x,y=2*np.round((mid-[w/2,h/2])/2).astype(int)
 assert 0<=x and x+w<=3840 and 0<=y and y+h<=2160
 params['samples'].append({'n':n,'x':int(x),'y':int(y),'w':w,'h':h,'joints':np.round(pin-[x,y],3).tolist(),'q':q.tolist()})
(root/'cache'/'lens.json').write_text(json.dumps(params,indent=2))
