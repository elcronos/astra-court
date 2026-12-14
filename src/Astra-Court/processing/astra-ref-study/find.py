import sys,numpy as np,json
sys.path.insert(0,'depth')
import geometry as g
g.load_long()
d=json.load(open('depth/long-replay.json'))
p=np.array(d['pose'])*.001
P=p[:,0]
h=P[:,3:5].mean(1)
if __name__=='__main__':
 print(d.keys(),str(d.get("players"))[:550])
 print(h[::50],P[170,:7])
 for i in range(0,36,3):
  v=g.court(g.C[i])-h
  dx=np.cross(v,[0,1,0]);dx/=np.linalg.norm(dx,axis=1)[:,None]
  w=np.linalg.norm(g.pin(i,h+.08*dx)-g.pin(i,h-.08*dx),axis=1)
  print(i,np.round([w[170],min(w),np.median(w),max(w),np.argmax(w)/25],2))
