"""Procedural stereo track for the 24-second edit. No external samples."""
import numpy as np, wave
from scipy.signal import butter,sosfilt,fftconvolve
S=48000
rng=np.random.default_rng(44)
out=np.zeros((24*S,2))
def t(d):return np.arange(round(d*S))/S
def noise(x,l,h):
 y=sosfilt(butter(2,[l,h],btype='band',fs=S,output='sos'),rng.normal(size=len(x)))
 return y/y.std()
def put(start,y,g=1,p=0):
 i=round(start*S)
 a=max(0,-i)
 k=min(len(y),len(out)-i)
 if k>a:out[i+a:i+k]+=y[a:k,None]*g*np.sqrt([1-p,1+p])
def sine(ph):return np.sin(2*np.pi*ph)
def gate(x,end,s=.02):
 return np.minimum(np.clip(x/s,0,1),np.clip((end-x)/s,0,1))
def chime(at,f,g=.13,dec=.5,p=0):
 x=t(dec*6)
 y=sum(a*sine(m*f*x)*np.exp(-x*m**.8/dec) for m,a in [(1,1),(2,.24),(3.01,.22),(5.03,.073),(6.9,.055)])
 y*=gate(x,x[-1],.004)
 put(at,y,g,p)
 put(at+.294,y,g*.18,-.6)
 put(at+.59,y,g*.085,.55)
def boom(at,h=49,g=.58):
 x=t(.91)
 y=sine(x*h+3.3*(1-np.exp(-x*61)))+0.21*sine(h*2*x)
 put(at,(y*np.exp(-7*x)+noise(x,700,2900)*.24*np.exp(-160*x))*gate(x,.91,.0015),g)
def hit(at,f,p):
 x=t(.49)
 y=.8*sine(f*x+1.8*(1-np.exp(-55*x)))*np.exp(-23*x)+.34*sine(f*2.3*x)*np.exp(-34*x)
 y+=noise(x,550,3100)*np.exp(-108*x)*.53+noise(x,175,650)*np.exp(-36*x)*.43
 put(at,y*gate(x,.49,.001),.46,p)
def rush(at,d,g,dir=1):
 x=t(d)
 u=x/d
 for k in [-1,1]:
  pan=np.sin(np.pi*u)**1.5*(1-k*dir*np.cos(np.pi*u))
  y=noise(x,50,360)*.80+noise(x,450,1800)*.28+noise(x,3000,5200)*.075
  put(at-d*.5,y*pan,g,k*.82)
def bass(at,f,d,g=.2):
 x=t(d)
 v=sine(x*f)+.42*sine(2*f*x)+.19*sine(3*f*x)
 put(at,np.tanh(v*1.4)*np.exp(-.9*x)*gate(x,d,.035),g)
# The rising and falling arena bed ducks when the clock stops.
x=t(24)
volume=np.interp(x,[0,.25,3.52,3.68,4.7,7.1,10,12.62,14.6,17.79,18,19.31,19.7,20.53,21,24],[0,1,1.07,.08,.1,.38,.22,.5,.14,.3,1,1.4,1,1.3,.0,0])
for p in [-.95,.95]:
 crowd=sum(noise(x,lo,hi)*a for lo,hi,a in [(205,550,.022),(650,1350,.013),(1750,4600,.009)])
 put(0,crowd*volume,.89,p)
for j,at in enumerate([.19,.76,1.37,1.95,2.51,3.12,19.27,19.88,20.38]):
 hit(at,[143,135,127,134,158,136,213,147,123][j],.42*np.cos(j*1.4))
for at in [.37,1.74,2.87,3.22,18.1,19.79,20.23]:
 x=t(.173)
 y=sine(1490*x+330*x*x+1.33*sine(18*x))+.32*sine(2954*x)
 put(at,y*gate(x,.173,.055)**2*(1+.3*noise(x,65,130)),.034,rng.uniform(-.8,.8))
for at,d,g in [(3.54,.68,.074),(4.74,1.34,.042),(6.84,1.58,.15),(9.87,1.06,.069),(12.7,.78,.08),(14.08,1.26,.09),(16.12,1.6,.073),(17.78,.66,.088),(20.85,.86,.125)]:
 rush(at,d,g,-1 if 12<=at<18 else 1)
for at in [0,1.8,3.6,4.8,6.6,7.2,8.4,9.9,10.8,12.6,14.6,15.75,16.95,17.8,19.3,21]:
 boom(at,49,.69 if at in [3.6,14.6,21] else .5)
for at,f,d in [(.05,49,1.22),(1.82,58.27,1.45),(3.6,36.71,.67),(4.84,49,1.65),(6.75,43.65,1.3),(8.42,38.89,1.51),(10,49,2.41),(12.61,43.65,1.85),(14.62,38.89,1.22),(16.02,43.65,1.68),(17.82,49,1.25),(19.31,58.27,1.18),(21,49,2.82)]:
 bass(at,f,d)
for at,notes in [(0,[196,293.66,392,466.16]),(4.8,[196,293.66,392,466.16]),(7.2,[174.61,261.63,349.23,392]),(9.9,[155.56,293.66,392,587.33]),(14.6,[155.56,233.08,349.23,392]),(17.8,[196,293.66,392,587.33]),(21,[98,196,293.66,392,587.33])]:
 for i,f in enumerate(notes):
  chime(at+i*(.065 if at==21 else .15),f,.1 if at!=21 else .14,.62 if at!=21 else .93,(-1)**i*.25)
for j in list(range(12))+list(range(16,34))+list(range(50,59)):
 at=j*.30
 x=t(.13)
 put(at,noise(x,5900,11700)*np.exp(-52*x)*gate(x,.13,.002),.07 if j%2 else .037,.36*(-1)**j)
 if j%4==2:
  put(at,noise(x,780,5600)*np.exp(-26*x)*gate(x,.13,.001),.105)
for at in [3.6,10,12.60,14.6,17.8]:
 chime(at,784,.085,.16)
 chime(at+.06,1174,.04,.22)
for j in range(34):
 a=4.24+5.66*np.arccos(1-j*2/33)/np.pi
 chime(a,1180+15*j,.034,.014,j/22-.75)
for i in range(2):
 x=t(1.5)
 impulse=rng.normal(size=len(x))*np.exp(-x*5.3)*gate(x,1.5,.031)
 impulse/=np.linalg.norm(impulse)
 out[:,i]+=fftconvolve(out[:,i],impulse)[:24*S]*.27
out=np.tanh(1.43*out)*.887*gate(t(24),24,.22)[:,None]
with wave.open('Astra-score.wav','wb') as a:
 a.setparams((2,2,S,len(out),'NONE','not compressed'))
 a.writeframes((out*32767).astype('<i2').tobytes())
