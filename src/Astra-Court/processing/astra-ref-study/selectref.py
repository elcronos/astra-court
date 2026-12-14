from find import *
from pathlib import Path
root=Path('/tmp/astra-ref-study')
dot=lambda x,y:(x*y).sum(-1)
unit=lambda x:x/(np.linalg.norm(x,axis=-1)[:,None]+1e-8)
face=unit(np.cross(P[:,3]-P[:,4],[0,1,0]))
chest=unit(np.cross(P[:,5]-P[:,6],[0,1,0]))
b=P[:,[5,6,11,12]].mean(1)
actors=p[:,:,[5,6,11,12]].mean(2)
a=[]
for i in range(0,36,3):
 v=g.court(g.C[i])-h
 dx=unit(np.cross(v,[0,1,0]))
 w=np.linalg.norm(g.pin(i,h+.08*dx)-g.pin(i,h-.08*dx),axis=1)
 f=unit(v*[1,0,1])
 fr=dot(face,f)
 ch=dot(chest,f)
 oth=g.pin(i,actors.reshape(-1,3)).reshape(700,10,2)
 depth=np.linalg.norm(actors-g.court(g.C[i]),axis=-1)
 diff=oth[:,1:,:]-oth[:,:1,:]
 gap=np.linalg.norm(diff*[1,.34],axis=-1)/w[:,None]*.16
 clear=np.minimum(1, np.min(gap+10*(depth[:,1:]>depth[:,:1]),axis=1)/.64)
 prev=np.linalg.norm(np.gradient(g.pin(i,h),axis=0),axis=-1)
 speed=np.linalg.norm(np.gradient(g.pin(i,b),axis=0),axis=-1)
 for n in range(700):
  common=w[n] * (0.35+.65*clear[n])
  a.append([n,i,w[n],fr[n],ch[n],common*(.1+.90*fr[n])/(1+.033*prev[n]), common*(.1+.90*ch[n])/(1+.015*speed[n]),common*(.1-.9*ch[n])/(1+.016*speed[n]),common*(1.-abs(ch[n]))/(1+.012*speed[n])])
page=['<style>body{margin:0;background:#111;color:#ccc;display:grid;grid-template-columns:repeat(10,138px);font:13px system-ui}div{overflow:hidden;width:136px;height:342px;background-position:-12px -41px;}b{background:#10161e;display:block;padding:2px;color:white}</style>']
for idx in range(5,9):
 sel=[]
 for n,i,w,fr,ch,*score in sorted(a,key=lambda t:-t[idx]):
  if all(abs(n-m)>14 for m in sel):
   sel.append(n)
   page.append(f'<div style="background-image:url(file:///tmp/worldhd/v{i}/{n}.jpg)"><b>{i} / {n} • {w:.1f}px</b></div>')
   if len(sel)==10: break
for i in (0,3,6,9,12,15,18,21,24,27):
 page.append(f'<div style="background-image:url(file:///tmp/worldhd/v{i}/170.jpg)"><b>{i} / 170</b></div>')
(root/'preview.html').write_text(''.join(page))
print(len(a),max(a,key=lambda x:x[2]),np.percentile(np.array(a)[:,2],[0,25,50,75,95,100]))
