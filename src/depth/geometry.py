from pathlib import Path
import numpy as np,json,cv2 as cv
D=Path(__file__).parent
poses=json.loads((D/'poses.json').read_text())
K,dist,R,t,P,C=[np.array([row[q] for row in poses]) for q in ('K','dist','R','t','P','C')]
def und(i,q):
 q=np.array(q,float)
 return cv.undistortPoints(q.reshape(-1,1,2),K[i],dist[i],P=K[i]).reshape(q.shape)
def tri(views):
 m=[]
 for i,a in views.items():
  x,y=und(i,np.array(a)*2)
  m.extend([x*P[i,2]-P[i,0],y*P[i,2]-P[i,1]])
 r=np.linalg.svd(m)[2][-1]
 return r[:3]/r[3]
anchors=[
 ([2.45,0,5.8],{0:[370,357],33:[460,270],17:[389,318]}),
 ([-2.45,0,5.8],{0:[533,246],33:[615,391],17:[697,341]}),
 ([2.45,0,0],{0:[777,503],33:[145,340]}),
 ([-2.45,0,0],{0:[844,327],33:[194,519]}),
 ([0,3.05,1.575],{0:[743,164],33:[243,182],17:[522,261]})]
def similarity(A,B):
 a=A-A.mean(0);b=B-B.mean(0)
 u,s,v=np.linalg.svd(a.T@b)
 rot=v.T@u.T
 sc=s.sum()/(a*a).sum()
 return rot*sc,B.mean(0)-A.mean(0)@rot.T*sc
A=np.array([tri(v) for w,v in anchors])
B=np.array([w for w,v in anchors])
M,T=similarity(A,B)
def court(pts):return np.asarray(pts)@M.T+T
def xyz(pts):return (np.asarray(pts)-T)@np.linalg.inv(M.T)
def pin(i,pts):return cv.projectPoints(xyz(pts),R[i],t[i],K[i],dist[i])[0].reshape(-1,2)
def back(i,pts,h):
 ray=np.column_stack((und(i,pts),np.ones(len(pts))))@np.linalg.inv(K[i]).T@R[i]@M.T
 c=court(C[i])
 return ray*((h-c[1])/ray[:,1])[:,None]+c
if __name__=='__main__':
 print(M,T,np.linalg.det(M))
 print(court(A));print(court(C[::4]));print(court(json.loads((D/'ball.json').read_text()))[::5])

def load_long():
 global M,T,poses,K,dist,R,t,P,C
 poses=json.loads((D/'longposes.json').read_text())
 K,dist,R,t,P,C=[np.array([row[q] for row in poses]) for q in ('K','dist','R','t','P','C')]
 d=json.loads((D/'longcourt.json').read_text())
 M,T=np.array(d['M']),np.array(d['T'])
