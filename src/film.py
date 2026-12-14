"""Build the 4:5 replay. All cuts use recorded VRU frames, never a generated player POV."""
import math,sys,subprocess
from functools import lru_cache
from pathlib import Path
from PIL import Image,ImageFont,ImageDraw
import numpy as np
import cv2 as cv
from replay import root,frames,centers,scale,still,crop
cv.setNumThreads(4)
W,H=1080,1350
FPS=25
mint=(108,255,207)
white=(250,252,255)
ink=(7,16,24)
arc=np.array([[1490,317],[1469,293],[1446,270],[1424,248],[1400,226],[1374,208],[1350,186],[1326,167],[1301,152],[1273,136],[1248,124],[1219,114],[1192,103],[1163,94],[1131,87],[1105,81],[1073,77],[1043,75],[1013,74],[982,73],[952,74]],float)
def sat(x):return max(0,min(1,x))
def smooth(a,b,x):
 u=sat((x-a)/(b-a))
 return u*u*(3-2*u)
def ease(a,b,x):return .5-.5*math.cos(math.pi*sat((x-a)/(b-a)))
def mix(a,b,t):return (1-t)*a+t*b
def sample(v,idx):
 i=min(len(v)-2,int(idx))
 return mix(v[i],v[i+1],idx-i)
def capcenter(c,w):return np.clip(c,[w/2,w*.625],[1920-w/2,1080-w*.625])
def real(i,n,c,w):
 return crop(source(i,n),*c,w,(W,H))
@lru_cache(maxsize=46)
def source(i,n):
 if (i,n) in extra:return extra[i,n]
 return still(i,n)
extra={}
def load_ext():
 for i,a,b in [(0,88,155),(20,205,250)]:
  for j,img in frames(i,a,b):extra[i,j]=img
# motion-compensated interpolation between adjacent synchronised angles or times
# use raw images exactly at the source positions
@lru_cache(maxsize=2)
def grid(w,h):
 return np.stack(np.meshgrid(np.arange(w),np.arange(h)),2).astype(np.float32)
def pair(a,b,ball=None):
 W0=544;H0=680
 def gray(x):return cv.cvtColor(cv.resize(x,(W0,H0),interpolation=cv.INTER_AREA),cv.COLOR_BGR2GRAY)
 g,h=gray(a),gray(b)
 alg=cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_MEDIUM)
 alg.setFinestScale(0)
 alg.setVariationalRefinementIterations(3)
 alg.setGradientDescentIterations(16)
 f,r=alg.calc(g,h,None),alg.calc(h,g,None)
 if ball is not None:
  for d,(u,v) in zip([f,r],[ball,ball[::-1]]):
   pt=u*(W0/W)
   roi=grid(W0,H0)-pt.astype('float32')
   weight=np.clip(1.6-np.sum(roi**2,axis=2)/300,0,1)[:,:,None]
   d[:]=d*(1-weight)+(v-u)*(W0/W)*weight
 return f,r
def tween(a,b,k,d):
 if k<.003:return a
 if k>.997:return b
 def warp(x,f,t):
  m=grid(f.shape[1],f.shape[0])
  flow=cv.remap(f,m-f*t, None,cv.INTER_LINEAR,borderMode=cv.BORDER_REPLICATE)
  flow=cv.resize(flow,(W,H))*(t*W/f.shape[1])
  return cv.remap(x,grid(W,H)-flow,None,cv.INTER_LINEAR,borderMode=cv.BORDER_REPLICATE)
 return cv.addWeighted(warp(a,d[0],k),1-k,warp(b,d[1],1-k),k,0)
@lru_cache(maxsize=4)
def orbit_flow(i):
 return pair(orbcrop(i,500,.5,.26),orbcrop(i+1,500,.5,.26))
def orbcrop(i,wide,bx,by):
 z=wide*scale[i]
 x,y=centers[i]
 return real(i,178,(x+(.5-bx)*z,y+(.5-by)*z*1.25),z)
def orbit(angle,w,bx,by):
 i=min(32,int(angle));u=angle-i
 a=orbcrop(i,w,bx,by)
 b=orbcrop(i+1,w,bx,by)
 if u<.004:return a
 if u>.996:return b
 if i in (13,14,15):
  # backboard crosses the line of sight, bridge its edge with a quick whip
  return cv.blur(a if u<.5 else b,(81,3))
 def adapt(flow):
  sh=flow.shape[0];sw=flow.shape[1];s=w/500
  shift=(np.array([.50,.26])-s*np.array([bx,by]))*[sw,sh]
  return cv.warpAffine(flow,np.float32([[s,0,shift[0]],[0,s,shift[1]]]),(sw,sh),flags=cv.INTER_LINEAR|cv.WARP_INVERSE_MAP,borderMode=cv.BORDER_REPLICATE)/s
 return tween(a,b,u,[adapt(d) for d in orbit_flow(i)])
def point_on(s,c,w):return (s-capcenter(c,w))*W/w+np.array([W/2,H/2])
def follow(n):
 # keep the release pinned as the camera leaves the full-speed video
 j=n-178
 cam=33;w=599*scale[cam]
 c0=centers[cam]+np.array([-.084*w,.26*w])
 progress=smooth(0,17,j)
 c=c0+np.array([-352,-130])*progress
 w=w-93*progress
 c=capcenter(c,w)
 i=min(197,int(n));k=n-i
 proj=lambda p:point_on(p,c,w)
 p,q=map(proj,arc[i-178:i-176])
 a,b=real(cam,i,c,w),real(cam,i+1,c,w)
 f=tween(a,b,k,pair(a,b,(p,q))) if .005<k<.995 else (a if k<.5 else b)
 return f,np.array([proj(v) for v in arc[:i-177]]+[mix(p,q,k)])
# Fixed tonal treatment across all cameras.
v=np.arange(256,dtype='float32')
lut=np.stack([np.clip(v*1.15-6+np.exp(-v/31)*12,0,252),np.clip(v*1.16-8+np.exp(-v/34)*13,0,252),np.clip(v*1.17-11+np.exp(-v/33)*13,0,254)],axis=-1).reshape(-1,1,3).astype('uint8')
def grade(f):
 f=cv.LUT(f,lut)
 blur=cv.GaussianBlur(f,(5,5),1.15)
 f=cv.addWeighted(f,1.38,blur,-.38,0)
 return cv.cvtColor(f,cv.COLOR_BGR2RGB)
def scene(t):
 track=None
 s1=ease(3.60,4.85,t)
 sweep=ease(4.24,9.9,t)
 u=ease(14.64,17.74,t)
 if t<3.60:
  n=88+int(round(t*25));a=0
  w=mix(856,610*scale[0],smooth(1.4,3.6,t))
  x=830+174*smooth(.0,1.6,t)-208*smooth(1.84,3.42,t)
  f=real(0,n,(x,368),w)
  mode='PLAY'
 elif t<10:
  n=178
  a=33*sweep
  w=610-158*s1+147*ease(7.78,9.90,t)
  bx=.5+.084*sweep
  by=.22+.031*s1-.011*sweep
  f=orbit(a,w,bx,by)
  shift=smooth(11.25,13.7,a)*(1-smooth(15.5,17.5,a))
  if shift>0:f=cv.blur(f,(1+2*int(shift*28),1))
  mode='ORBIT' if 4.26<t<9.86 else 'PAUSED'
 elif t<14.6:
  a=33
  x=(t-10)/2.6
  n=178+20*(.5-.5*math.cos(math.pi*x)) if t<12.6 else 198-20*ease(12.6,14.6,t)
  f,track=follow(n)
  mode='SLOW MOTION' if t<12.6 else 'REWIND'
 elif t<17.8:
  n=178
  a=33-13*u
  w=599-154*ease(14.6,16.04,t)+309*ease(16.04,17.8,t)
  f=orbit(a,w,.584+.045*u,.24+.034*u)
  mode='ORBIT'
 else:
  a=20
  n=min(249,178+int(round((t-17.8)*25)))
  k=smooth(178,210,n)
  w=754-163*smooth(182,194,n)+127*smooth(203,226,n)
  x=1333+(.5-.629)*754-393*smooth(182,215,n)+202*smooth(215,236,n)
  y=260+(.50-.274)*754*1.25-335*smooth(178,192,n)+405*smooth(196,217,n)
  f=real(20,n,(x,y),w)
  mode='PLAY'
 return grade(f),n,a,mode,track

@lru_cache(maxsize=150)
def font(kind,sz):
 fn,idx={'title':('Avenir Next Condensed',9),'brand':('Avenir Next',9),'body':('Avenir Next',2),'number':('Menlo',1),'label':('Menlo',0)}[kind]
 return ImageFont.truetype('/System/Library/Fonts/'+fn+'.ttc',sz,index=idx)

def letter(d,pt,s,kind,sz,c,anchor='lm',spacing=0):
 ft=font(kind,sz)
 if not spacing:
  d.text(pt,s,fill=c,font=ft,anchor=anchor)
  return
 w=sum(ft.getlength(ch)+spacing for ch in s)-spacing
 x,y=pt
 x-= {'l':0,'r':1,'m':.5}[anchor[0]]*w
 for ch in s:
  d.text((x,y),ch,fill=c,font=ft,anchor='lm')
  x+=ft.getlength(ch)+spacing
def brand(d,x,y,size):
 for idx in range(3):
  origin=x+idx*size*.41
  d.polygon([(origin,y+size*.48),(origin+.4*size,y-size*.48),(origin+.70*size,y-size*.48),(origin+.30*size,y+size*.48)],fill=mint)
 letter(d,(x+size*1.8,y),'ASTRA','brand',int(size*1.21),white,spacing=2)
def alpha(im):
 return Image.fromarray(im).convert('RGBA')
def composite(img,layer,k):
 if k>=1:img.alpha_composite(layer)
 elif k>0:
  layer.putalpha(layer.getchannel('A').point(lambda a:int(a*k)))
  img.alpha_composite(layer)
def blank():return Image.new('RGBA',(W,H),(0,0,0,0))
@lru_cache(maxsize=2)
def veil():
 y=np.arange(H)[:,None]/H
 a=((1-np.clip(y/.178,0,1))**1.7*.90+np.clip((y-.53)/.39,0,1)**1.15*.98)
 out=Image.new('RGBA',(W,H),ink)
 out.putalpha(Image.fromarray(np.repeat(np.uint8(255*np.clip(a,0,.99)),W,axis=1)))
 return out
def heading(img,t,cover=False):
 k=smooth(-.18,.16,t)*(1-smooth(2.16,2.64,t))
 if not (k or cover): return
 layer=blank()
 d=ImageDraw.Draw(layer)
 for j in range(530,1160):
  d.line((0,j,1080,j),fill=(*ink,int(99*smooth(530,876,j)*(1-smooth(994,1160,j)))))
 if cover: k=1
 for j,(s,c) in enumerate([('ONE SHOT.',white),('34 CAMERAS.',mint)]):
  dy=(1-smooth(-.15+j*.18,.20+j*.18,t))*45
  if cover:dy=0
  sz=130 if not cover else 148
  letter(d,(45+dy,(869 if cover else 888)+j*(132 if cover else 121)+dy),s,'title',sz,c)
 composite(img,layer,k)
def ui(img,t,n,a,mode):
 d=ImageDraw.Draw(img)
 brand(d,54,69,37)
 letter(d,(328,70),'REPLAY','body',26,mint,spacing=4)
 # Playback state remains separated from the ball even at the apex.
 x=1016
 label={'PLAY':'PLAY','PAUSED':'PAUSE','ORBIT':'TIME LOCK','SLOW MOTION':'BALL TRACK','REWIND':'REWIND'}[mode]
 w=font('number',29).getlength(label)
 letter(d,(x,70),label,'number',29,white,'rm')
 x-=w+33
 if mode=='PLAY':
  d.polygon([(x-10,56),(x+12,70),(x-10,84)],fill=mint)
 elif mode=='REWIND':
  for s in (0,-16):d.polygon([(x+6+s,58),(x-10+s,70),(x+6+s,82)],fill=mint)
 elif mode=='SLOW MOTION':
  d.ellipse((x-12,58,x+12,82),outline=mint,width=3)
  d.ellipse((x-4,66,x+4,74),fill=mint)
 else:
  for u in (-10,4):d.rectangle((x+u,57,x+u+6,83),fill=mint)
 # Angle and time tracks operate independently.
 left=58;right=W-58
 active=mode in ('ORBIT','PAUSED')
 letter(d,(left,1123),'CAMERA','body',25,white,spacing=3)
 letter(d,(right,1123),'%02d'%int(round(a)),'number',36,mint if active else white,'rm')
 for i in range(34):
  x=left+7+(right-left-14)*i/33
  f=max(0,1-abs(i-a)/2.35)
  size=7+(i%5==0)*4+10*f
  d.rounded_rectangle((x-4,1182-size,x+4,1182+size),4,fill=tuple(int(mix(q,s,f)) for q,s in zip((119,139,153),mint)))
 x=left+7+(right-left-14)*a/33
 d.ellipse((x-8,1174,x+8,1190),fill=mint)
 letter(d,(left,1240),'GAME FOOTAGE','body',25,white,spacing=3)
 letter(d,(right,1240),f'{n/25:05.2f} s','number',34,white if active else mint,'rm')
 d.rounded_rectangle((left,1292,right,1298),3,fill=(83,106,118))
 x=left+(right-left)*n/250
 d.rounded_rectangle((left,1292,x,1298),3,fill=mint)
 d.ellipse((x-11,1284,x+11,1306),fill=white)
def decorate(img,t,a,track):
 if 3.60<=t<10 or 14.6<=t<17.8:
  # Locator pin follows a measured anchor, suppressed during the real backboard wipe.
  if t<10:
   x=W*(.5+.084*ease(4.24,9.9,t))
   y=H*(.22+.031*ease(3.60,4.85,t)-.011*ease(4.24,9.9,t))
   k=smooth(3.60,3.81,t)*(1-smooth(9.72,10,t))*(1-smooth(11.7,13,a)+smooth(15.95,17.5,a))
   pulse=1-smooth(3.60,4.02,t)
  else:
   u=ease(14.64,17.74,t)
   x=W*(.584+.045*u);y=H*(.24+.034*u)
   k=1-smooth(17.28,17.8,t);pulse=0
  layer=blank();d=ImageDraw.Draw(layer)
  r=51+70*pulse
  for h in range(4):d.arc((x-r,y-r,x+r,y+r),h*90+20,h*90+70,mint,4)
  composite(img,layer,min(1,k))
 if track is not None:
  layer=blank();d=ImageDraw.Draw(layer)
  x,y=track[-1]
  pts=[tuple(map(float,p)) for p in track if np.linalg.norm(p-track[-1])>44]
  if len(pts)>1:
   d.line(pts,fill=(7,18,27,128),width=8)
   d.line(pts,fill=mint,width=4,joint='curve')
  for p,q in pts[::2]:
   d.ellipse((p-5,q-5,p+5,q+5),fill=white)
  for h in range(4):d.arc((x-51,y-51,x+51,y+51),h*90+20,h*90+70,mint,4)
  composite(img,layer,smooth(10,10.24,t)+.0)
 if (3.6<t<5.95) or (12.62<t<14.58) or (15.28<t<17.65):
  if t<6:s='MOVE THE CAMERA';lo,hi=3.6,5.95
  elif t<14.6:s='REWIND THE SHOT';lo,hi=12.62,14.58
  else:s='RESUME FROM HERE';lo,hi=15.28,17.65
  k=smooth(lo,lo+.21,t)*(1-smooth(hi-.2,hi,t))
  layer=blank();d=ImageDraw.Draw(layer)
  letter(d,(53,1015+23*(1-k)),s,'title',78,white)
  composite(img,layer,k)
@lru_cache(maxsize=1)
def tiles():
 # A wall of actual frames. Shot-clock views kept in the main camera move.
 b=Image.new('RGB',(W,H),ink)
 for j,i in enumerate([0,4,8,10,12,13,16,17,19,21,23,24,25,26,27,28,29,30,31,33]):
  im=Image.fromarray(grade(orbcrop(i,498,.5,.225))).resize((267,267+66),Image.Resampling.LANCZOS)
  b.paste(im,(270*(j%4),337*(j//4)-160))
 return b
def final(t):
 v=smooth(20.60,21.36,t)
 w=int(1080+45*(t-20.6))
 h=round(w*1.25)
 b=tiles().resize((w,h))
 b=b.crop(((w-W)//2,(h-H)//2,(w-W)//2+W,(h-H)//2+H)).convert('RGBA')
 b.alpha_composite(Image.new('RGBA',(W,H),(*ink,int(60+157*v))))
 layer=blank();d=ImageDraw.Draw(layer)
 brand(d,149,558,88)
 letter(d,(944,561),'REPLAY','body',52,mint,'rm',5)
 letter(d,(540,697),'Pause time. Move the camera.','body',49,white,'mm')
 d.line((372,815,708,815),fill=mint,width=3)
 letter(d,(540,1171),'AVS-VRU   /   GUANGZHOU   /   CC BY 4.0','number',28,white,'mm')
 letter(d,(540,1228),'Wu et al.   ·   Swift4D and LocalDyGS','body',29,white,'mm')
 letter(d,(540,1272),'34 recorded views with interpolated transitions','body',27,(190,208,215),'mm')
 composite(b,layer,smooth(20.93,21.31,t))
 return b
def compose(t,cover=False):
 if t>=21.0:img=final(t)
 else:
  frame,n,a,mode,track=scene(t)
  img=alpha(frame);img.alpha_composite(veil())
  if not cover:decorate(img,t,a,track)
  heading(img,t,cover)
  ui(img,t,n,a,mode)
  if t>=20.60:img=Image.blend(img,final(t),smooth(20.6,20.96,t))
 return np.asarray(img.convert('RGB'))
def export():
 load_ext()
 img=compose(8.52,True)
 Image.fromarray(img).save('Astra-Cover.jpg',quality=95)
 title='Astra Replay | One shot, 34 cameras'
 attribution='Guangzhou footage by AVS-VRU / Wu et al., Swift4D and LocalDyGS. https://huggingface.co/datasets/BestWJH/VRU_Basketball CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ . Reframed, colour graded, retimed, tracked and interpolated with original graphics and sound.'
 proc=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1350','-framerate','25','-i','-','-c:v','libx264','-preset','fast','-crf','16','-maxrate','20M','-bufsize','25M','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-metadata','title='+title,'-metadata','comment='+attribution,str(root/'cut.mp4')],stdin=subprocess.PIPE)
 for frame in range(600):
  proc.stdin.write(compose(frame/25).tobytes())
  if frame%100==0:print(frame,flush=True)
 proc.stdin.close()
 assert proc.wait()==0
if __name__=='__main__':
 if 'mux' not in sys.argv:export()
 if Path('Astra-score.wav').is_file():
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(root/'cut.mp4'),'-i','Astra-score.wav','-c:v','copy','-c:a','aac','-b:a','224k','-movflags','+faststart','-t','24','Astra-Replay.mp4'],check=True)
