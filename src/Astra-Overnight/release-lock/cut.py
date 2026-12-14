"""New private 4:5 cut, using read-only source files. Run with -B."""
from pathlib import Path
from functools import lru_cache
import sys, subprocess, math
from PIL import Image, ImageDraw
import numpy as np
scratch=Path(__file__).resolve().parent
dest=scratch.parent
base=dest.parent
sys.path.insert(0,str(base))
import film as f
import cv2 as cv
from replay import files
assert len(files)==34
output=dest/'Astra-Release-Lock.mp4'
poster=dest/'Astra-Release-Lock.jpg'
W,H=f.W,f.H
ink,mint,white=f.ink,f.mint,f.white
def marks(img,x,y,r):
    d=ImageDraw.Draw(img)
    for i in range(4):
        d.arc((x-r,y-r,x+r,y+r),90*i+19,90*i+71,fill=mint,width=4)

def hook(j):
    # Start with the actual result. Reverse the *camera order* for a short
    # preview of the release. The source timestamp stays at exactly 7.12 s.
    t=j/44
    u=.48*t+.52*f.smooth(0,1,t)
    a=31-12*u
    width=409+52*f.ease(0,1,t)
    x=.56+.018*u
    y=.228+.02*u
    img=f.alpha(f.grade(f.orbit(a,width,x,y)))
    img.alpha_composite(f.veil())
    marks(img,W*x,H*y,55)
    f.ui(img,j/25,178,a,'ORBIT')
    layer=f.blank()
    d=ImageDraw.Draw(layer)
    for b in range(585,1100):
        d.line((0,b,1080,b),fill=(*ink,int(140*f.smooth(585,862,b)*(1-f.smooth(998,1100,b)))))
    d.rounded_rectangle((54,737,480,793),8,fill=(*ink,220))
    d.rectangle((55,744,60,786),fill=mint)
    f.letter(d,(80,765),'34 SYNCED CAMERAS','number',31,white,spacing=4)
    f.letter(d,(48,870),'PAUSE THE GAME.','title',113,white)
    f.letter(d,(48,989),'MOVE THE CAMERA.','title',113,mint)
    f.composite(img,layer,1-f.smooth(39,44,j))
    return img.convert('RGB')

def position(n):
    return 33*f.ease(4.24,9.9,n/25)

def clock_cut(j):
    # Match the original speed as the zoom starts, slow almost to a hold,
    # then make one pin-registered cut in the same frame of game time.
    def hermite(a,b,va,vb,k,duration):
        return f.mix(a,b,k*k*(3-2*k))+duration*k*(1-k)*(va*(1-k)-vb*k)
    def rate(n):return (position(n+.01)-position(n-.01))/.02
    if j<172:
        return min(12,hermite(position(151),12,rate(151),.06,(j-151)/20,20))
    return max(17,hermite(17,position(193),.06,rate(193),(j-172)/21,21))

def bridge(j):
    t=j/25
    a=clock_cut(j)
    w=452-134*f.ease(151,169,j)*(1-f.ease(174,193,j))
    x=.5+.084*a/33
    y=.251-.011*a/33
    # Keep the ball on the same pixel through the angle change.
    p=f.smooth(151,168,j)*(1-f.smooth(175,193,j))
    x=f.mix(x,.537,p);y=f.mix(y,.246,p)
    frame=f.orbit(a,w,x,y)
    img=f.alpha(f.grade(frame))
    img.alpha_composite(f.veil())
    marks(img,W*x,H*y,51+11*p)
    f.ui(img,t,178,a,'ORBIT')
    return img.convert('RGB')

@lru_cache(maxsize=1)
def contact_wall():
    # All 34 recordings appear at the end, including the two blocked angles.
    wall=Image.new('RGB',(W,H),ink)
    for i in range(34):
        frame=Image.fromarray(f.grade(f.orbcrop(i,485,.5,.244)))
        cell=frame.resize((177,222),Image.Resampling.LANCZOS)
        k=i+1
        wall.paste(cell,(k%6*180+1,k//6*225+1))
    d=ImageDraw.Draw(wall)
    for x,y in [(90,113),(990,1237)]:
        for m in [-12,6]:
            d.rounded_rectangle((x+m,y-19,x+m+9,y+19),2,fill=mint)
    return wall
f.tiles=contact_wall

def frame(j):
    t=j/25
    if j<45:return hook(j)
    if j<66:
        a,n,cam,mode,_=f.scene(t)
        img=f.alpha(a)
        img.alpha_composite(f.veil())
        f.ui(img,t,n,cam,mode)
        return img.convert('RGB')
    if 151<=j<=193:return bridge(j)
    return Image.fromarray(f.compose(t))

def test():
    f.load_ext()
    for g,js in enumerate([[0,11,22,34,44,45,52,60],[156,162,166,169,171,172,175,179,182,186,190,193],[516,521,532,578]]):
        board=Image.new('RGB',(1120,350*(len(js)//4)))
        for k,n in enumerate(js):
            im=frame(n)
            board.paste(im.resize((280,350),Image.Resampling.LANCZOS),(k%4*280,k//4*350))
        board.save(scratch/f'proof-{g}.jpg',quality=93)
    for j in range(150,195):print(j,round(clock_cut(j),3))
def export():
    f.load_ext()
    assert not output.exists() and not poster.exists()
    tmp=scratch/'encoded.mp4'
    info=('Guangzhou sequence, AVS-VRU Basketball / Wu et al., Swift4D and LocalDyGS. '
          'https://huggingface.co/datasets/BestWJH/VRU_Basketball '
          'https://creativecommons.org/licenses/by/4.0/ . Reframed, graded, retimed and '
          'interpolated. Recorded angles 12 and 17 are joined by a match cut. '
          'Original graphics and score. Private edit, publication rights unconfirmed.')
    cmd=['ffmpeg','-v','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1350','-framerate','25','-i','-',
         '-i',str(base/'Astra-Replay.mp4'),'-map','0:v:0','-map','1:a:0','-c:v','libx264','-preset','fast',
         '-crf','16','-maxrate','20M','-bufsize','25M','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709',
         '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy','-movflags','+faststart',
         '-metadata','title=Astra Replay | Pause the game. Move the camera.','-metadata','comment='+info,str(tmp)]
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    try:
        for j in range(600):
            im=frame(j)
            if j==13:im.save(scratch/'cover.jpg',quality=96,subsampling=0)
            proc.stdin.write(im.tobytes())
            if j%50==0:print('Completed',j,flush=True)
    finally:
        proc.stdin.close()
    assert proc.wait()==0
    tmp.rename(output)
    (scratch/'cover.jpg').rename(poster)
if __name__=='__main__':
    if sys.argv[-1]=='render':export()
    else:test()
