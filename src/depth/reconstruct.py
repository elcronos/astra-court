"""Group 2-D pose detections by agreement of their optical rays in court space."""
from pathlib import Path
import numpy as np, sys,pickle
import geometry as g
root=Path('/tmp/astra-3d')
name=sys.argv[1]
if name=='long':g.load_long()
cams={int(f.stem[5 if name=='long' else 2:]):np.load(f) for f in sorted(root.glob(('court' if name=='long' else name)+'[0-9]*.npz'))}
centers=g.court(g.C)
def inputs(n):
 ids=[];directions=[];weights=[];colors=[]
 for i,data in cams.items():
  a=data[str(n)]
  p=a[:,4:-1].reshape(-1,17,3)
  torso=p[:,[5,6,11,12]]
  h=a[:,3]-a[:,1]
  keep=(torso[:,:,2].mean(1)>.4)&(h>75)
  if not np.any(keep):continue
  p=p[keep];torso=torso[keep]
  uv=g.und(i,np.concatenate((torso[:,:,:2].mean(1,keepdims=True),p[:,:,:2]),axis=1))
  ray=np.concatenate((uv,np.ones_like(uv[:,:,:1])),axis=2)@np.linalg.inv(g.K[i]).T@g.R[i]@g.M.T
  ray/=np.linalg.norm(ray,axis=2,keepdims=True)
  mid=centers[i]+ray[:,0]*((1.24-centers[i,1])/ray[:,0,1])[:,None]
  cand=(np.abs(mid[:,0])<10)&(np.abs(mid[:,2]-14)<18)
  ids.extend([i]*sum(cand))
  directions.extend(ray[cand])
  weights.extend(p[cand,:,2])
  colors.extend(a[keep,-1][cand])
 return tuple(map(np.array,(ids,directions,weights,colors)))
def dot(a,b):return (a*b).sum(-1)
def reconstruct(n,verbose=False):
 ids,rays,conf,light=inputs(n)
 d=rays[:,0];o=centers[ids]
 l,r=np.triu_indices(len(d),1)
 b=dot(d[l],d[r]);w=o[r]-o[l]
 a,e=dot(w,d[l]),dot(w,d[r])
 s=(a-b*e)/(1.000000001-b*b);t=b*s-e
 p1=o[l]+s[:,None]*d[l];p2=o[r]+t[:,None]*d[r]
 xx=(p1+p2)/2
 test=(abs(b)<.98)&(s>1)&(t>1)&(np.linalg.norm(p1-p2,axis=1)<.15)&(xx[:,1]>.64)&(xx[:,1]<2.17)&(abs(xx[:,0])<8.6)&(abs(xx[:,2]-14)<15.7)
 xx=xx[test]
 # distance to each viewing ray, in metres
 def distances(x):
  v=x[:,None,:]-o
  return np.sqrt(np.maximum(0,dot(v,v)-dot(v,d)**2))
 ds=distances(xx)
 votes=np.maximum(0,1-(ds/.19)**2)
 out=[]
 while len(votes) and votes.sum(1).max()>1.72:
  k=votes.sum(1).argmax()
  obs=np.where(votes[k]>0)[0]
  obs=obs[np.argsort(ds[k,obs])]
  obs=obs[np.unique(ids[obs],return_index=True)[1]]
  if len(obs)<2:
   votes[k]=0;continue
  votes[:,obs]=0
  # Robust weighted intersection for 17 joints in parallel
  u=rays[obs,1:];origin=o[obs,None,:]
  A=np.eye(3)-u[:,:,:,None]*u[:,:,None,:]
  rhs=A@origin[:,:,:,None]
  wt=np.maximum(.01,conf[obs])**1.8
  W=wt.copy()
  prior=xx[k]+np.array([0,.46,0])[None,:]
  prior=np.repeat(prior,17,0)
  prior[5:7,1]-=.20;prior[7:11,1]-=.50;prior[11:13,1]-=.72;prior[13:15,1]-=1.16;prior[15:17,1]-=1.59
  for scale in [.18,.095,.059,.045]:
   reg=.006 if len(obs)>3 else .02
   lhs=np.einsum('ij,ijkl->jkl',W,A)+reg*np.eye(3)
   target=np.einsum('ij,ijkl->jkl',W,rhs)+reg*prior[:,:,None]
   skel=np.linalg.solve(lhs,target)[:,:,0]
   dv=skel-origin
   err=np.sqrt(np.maximum(0,dot(dv,dv)-dot(dv,u)**2))
   W=wt/(1+(err/scale)**2)
  m=skel[[5,6,11,12]].mean(0)
  if np.linalg.norm(m-xx[k])>.27:continue
  out.append((m,np.nanmedian(light[obs]),len(obs),skel,W.sum(0)))
 if verbose:
  for m,c,num,p,w in out:print('%5.1f %5.1f %5.1f    %3d  %2d   %4.2f %4.2f'%(*m,c,num,p[0,1],p[-2:,1].min()))
 return out
if __name__=='__main__':
 print('cameras',list(cams),flush=True)
 if len(sys.argv)>2:
  for n in sys.argv[2:]:print(n);reconstruct(int(n),True)
 else:
  seq={int(k):reconstruct(int(k)) for k in next(iter(cams.values())).files}
  print(len(seq),np.percentile([len(x) for x in seq.values()],[0,10,50,90,100]))
  pickle.dump(seq,open(root/f'{name}.pkl','wb'))
