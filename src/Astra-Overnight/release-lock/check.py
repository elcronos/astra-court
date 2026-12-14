"""Check the actual encoded media, source alignment and the audio packet stream."""
import cv2 as cv
import numpy as np
import subprocess, json, hashlib
import cut
from pathlib import Path
scratch=cut.scratch
old=cut.base/'Astra-Replay.mp4'
new=cut.output
def run(*args):
    return subprocess.check_output(list(map(str,args)))
def aac(path):
    return run('ffmpeg','-v','error','-i',path,'-map','0:a:0','-c:a','copy','-f','adts','-')
def info(path):
    return json.loads(run('ffprobe','-v','error','-of','json','-show_entries','stream=codec_name,width,height,nb_frames,duration,start_time,r_frame_rate,sample_rate,channels',path))
print(info(new))
assert info(old)==info(new)
audio=aac(new)
assert aac(old)==audio
print('AAC SHA256',hashlib.sha256(audio).hexdigest())
run('ffmpeg','-nostdin','-v','error','-xerror','-i',new,'-map','0:v:0','-map','0:a:0','-f','null','-')
print('Whole video and audio decoded without errors')
cover=cv.imread(str(cut.poster))
assert cover.shape==(1350,1080,3)
def samples(v,ids):
    out={}
    cap=cv.VideoCapture(str(v))
    count=0
    while True:
        ok,im=cap.read()
        if not ok:break
        if count in ids:out[count]=im
        count+=1
    cap.release()
    assert count==600
    return out
ids=[0,13,33,45,66,89,90,97,140,150,194,220,249,250,291,315,345,365,400,444,445,482,514,522,540,599]+list(range(165,181))
A=samples(old,ids);B=samples(new,ids)
def err(a,b):return cv.norm(a,b,cv.NORM_L1)/(a.size)
print('Cover / frame 13 mean channel error',round(err(cover,B[13]),3))
assert err(cover,B[13])<6
for n in [66,89,90,97,140,150,194,220,249,250,291,315,345,365,400,444,445,482,514]:
    mae=err(A[n],B[n])
    print(n,'unchanged sequence sample MAE',round(mae,3))
    assert mae<4
for n,i in [(171,12),(172,17)]:
    expected=cut.f.grade(cut.f.orbcrop(i,318,.537,.246))[:,:,::-1].copy()
    crop=np.s_[250:686,200:965,:]
    value=err(expected[crop],B[n][crop])
    print(n,'camera',i,'source frame 178 / 25 = 7.12','MAE',round(value,3))
    assert value<5
def sheet(groups,filename,width=224):
    out=np.vstack([np.hstack([cv.resize(d[n],(width,width*5//4),interpolation=cv.INTER_AREA) for n in js]) for d,js in groups])
    assert cv.imwrite(str(scratch/filename),out,[cv.IMWRITE_JPEG_QUALITY,95])
sheet([(d,[0,13,33,45,90]) for d in [A,B]]+[(d,[167,169,171,172,174]) for d in [A,B]],'comparison.jpg')
sheet([(B,list(range(i,i+4))) for i in range(165,181,4)],'transition.jpg')
sheet([(B,js) for js in [[0,45,89,90,97],[140,171,172,194,220],[250,291,315,345,365],[400,444,445,482,514],[522,540,599,13,33]]],'reel.jpg',184)
print('PASS')
