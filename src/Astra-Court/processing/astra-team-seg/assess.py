from refine import refine
import numpy as np, cv2 as cv, glob,os
p=np.fromfile('/tmp/world/pose.f32','f').reshape(700,10,17,3)
M=np.stack([np.fromfile(f'/tmp/worldhd/v{c}/local.f32','f').reshape(700,13,3,3) for c in range(0,36,3)])
def template(n,k,i):
 a=p[n,k]@M[i,n,k].T
 j=np.rint([80,168]+a[:,:2]/(1+a[:,2:])).astype(int)
 s=(j[5]+j[6])//2
 h=(j[11]+j[12])//2
 head=(j[3]+j[4])//2
 m=np.zeros((384,160),np.uint8)
 cv.line(m,s,h,1,43)
 cv.line(m,head,s,1,21)
 cv.circle(m,head,16,1,-1)
 for l in [0,1]:
  for a,b,r in [(5,11,17),(5,7,15),(7,9,13),(11,13,26),(13,15,17)]:
   cv.line(m,j[a+l],j[b+l],1,r)
  cv.circle(m,j[15+l]+[0,8],11,1,-1)
 return m.astype(np.float32),j
def run(n,k):
 pred={path.split('-')[-1][:-4]:np.load(path) for path in sorted(glob.glob(f'pred{n}-{k}-*.npz'))}
 stack=np.zeros((12,384,160),np.float32)
 scores=[]
 for i in range(12):
  c=i*3
  prior,j=template(n,k,i)
  ma=prior.sum()
  cand=[]
  for tag,d in pred.items():
   if f'{c}_mask' not in d:continue
   ms=d[f'{c}_mask'].astype(np.float32)/(1 if tag=='base' else 255)
   if len(ms)==0:continue
   overlap=(ms*prior).sum((1,2))
   area=ms.sum((1,2))
   f=2*overlap/(ma+area)
   weight=d[f'{c}_score']
   idx=np.argmax(f+.06*weight)
   if f[idx]<.485 or overlap[idx]/area[idx]<.42:continue
   cand.append((tag,ms[idx],float(f[idx]),float(weight[idx])))
  if not cand:
   scores.append(0);continue
  top=max(q[2] for q in cand)
  cand=[q for q in cand if q[2]>=top-.14]
  if top<.53:
   scores.append(0);continue
  w=np.array([(x[2]**3)*(.20+x[3])*(.65 if x[0]=='base' else 1.3) for x in cand])
  stack[i]=np.average([x[1] for x in cand],axis=0,weights=w)
  stack[i]=refine(n,k,i,stack[i],prior,j)
  scores.append(round(top*100) if stack[i].any() else 0)
 fname=f'{n}-{k}.bin'
 np.rint(stack*255).astype(np.uint8).tofile(fname+'.tmp')
 os.replace(fname+'.tmp',fname)
 print(n,k,len(pred),scores,flush=True)
if __name__=='__main__':
 import sys
 for n in list(map(int,sys.argv[1:])) or [170,475]:
  for k in range(1,10):run(n,k)
