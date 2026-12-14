# Clothed athlete geometry. Only exposed surfaces under the uniform go to the browser.
from check import *
from collections import defaultdict
import gzip
out=D.parent.parent/'Astra-Court/site/lab'
w=json.loads((D/'default_weights.mhw').read_text())['weights']
uv=np.array([list(map(float,l.split()[1:3])) for l in lines if l.startswith('vt ')])
parents={'pelvis':None,'spine':'pelvis','chest':'spine','neck':'chest','head':'neck'}
origins={'pelvis':[0,.974,0],'spine':[0,1.21,0],'chest':[0,1.463,.019],'neck':[0,1.563,.022],'head':[0,1.706,.062]}
groups={}
for side in ['L','R']:
 s='.'+side
 for key,parent,b in [('thigh','pelvis','upperleg01'),('shin','thigh','lowerleg01'),('ankle','shin','foot'),('toes','ankle','toe1-1'),('collar','chest','clavicle'),('arm','collar','upperarm01'),('fore','arm','lowerarm01'),('hand','fore','wrist'),('eye','head','eye')]:
  parents[key+s]=parent+(s if parent not in ['pelvis','head','chest'] else '')
  origins[key+s]=bones[b+s][0].tolist()
 for i in range(1,6):
  for q in range(1,4):
   b='finger%d-%d'%(i,q)+s
   parents[b]=('hand' if q==1 else 'finger%d-%d'%(i,q-1))+s
   origins[b]=bones[b][0].tolist()
 names={'wrist':'hand','foot':'ankle','upperarm':'arm','lowerarm':'fore','upperleg':'thigh','lowerleg':'shin','toe':'toes','metacarpal':'hand','clavicle':'collar','shoulder':'collar'}
 for k in w:
  if not k.endswith(s):continue
  for code,name in names.items():
   if k.startswith(code):groups[k]=name+s
keys=list(parents)
weights=np.zeros((len(pts),len(keys)))
for name,ww in w.items():
 key=groups.get(name,name if name in keys else ('neck' if name.startswith('neck') else 'chest' if name.startswith(('spine','breast','pelvis','root')) else 'head'))
 for i,f in ww:weights[i,keys.index(key)]+=f
ws=np.argsort(-weights,axis=1)[:,:4]
wt=np.take_along_axis(weights,ws,axis=1)
wt/=np.maximum(1e-5,wt.sum(1)[:,None])
# Exclude hidden waist, entire region under the shorts, and feet inside shoes.
skin=[]; idx=[]; table={}; active=False;normals=np.zeros_like(pts)
for line in lines:
 if line.startswith('g '):active=(line=='g body')
 if not active or not line.startswith('f '):continue
 pair=[tuple(int(t)-1 for t in a.split('/')[:2]) for a in line.split()[1:]]
 vs=[i for i,j in pair]; p=pts[vs];x,y,z=p.mean(0)
 if y<.086 or (.768<y<1.295 and abs(x)<.278):continue
 if .768<y<1.295 and not any(keys[ws[i][0]].split('.')[0] in ('arm','fore','hand') or keys[ws[i][0]].startswith('finger')for i in vs):continue
 ids=[]
 for i,j in pair:
  if (i,j) not in table:
   table[i,j]=len(skin);skin.append((i,j))
  ids.append(table[i,j])
 for j in range(2,len(ids)):
  idx.extend((ids[0],ids[j-1],ids[j]))
  normals[[vs[0],vs[j-1],vs[j]]]+=np.cross(p[j-1]-p[0],p[j]-p[0])
si,st=np.array(skin).T
normals/=np.maximum(np.linalg.norm(normals,axis=1,keepdims=True),1e-9)
assert wt[si].sum(1).min()>.99
data={'parents':parents,'origins':origins,'xyz':pts[si].round(6).flatten().tolist(),'uv':uv[st].round(6).flatten().tolist(),'index':idx,'bone':ws[si].flatten().tolist(),'weights':wt[si].round(5).flatten().tolist(),'normals':normals[si].round(5).flatten().tolist()}
with gzip.GzipFile(str(out/'athlete.bin'),'wb',mtime=0) as f:f.write(json.dumps(data,separators=(',',':')).encode())
(out/'poses.bin').write_bytes(np.array(json.loads((D.parent.parent/'depth/long-replay.json').read_text())['pose'],dtype='<i2').tobytes())
(out/'support.bin').write_bytes(np.array(json.loads((D.parent.parent/'depth/long-replay.json').read_text())['support'],dtype='u1').tobytes())
print(len(idx)//3,len(skin),len(keys))
