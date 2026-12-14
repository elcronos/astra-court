import numpy as np,os,glob,subprocess
for n in [170,475]:
 stack=np.zeros([12,768,320],np.float32)
 sel={}
 for path in sorted(glob.glob(f'pred{n}-*.npz')):
  tag=path.split('-')[1].split('.')[0]
  try:d=np.load(path)
  except:continue
  for camera in range(0,36,3):
   if f'{camera}_mask' not in d:continue
   masks=d[f'{camera}_mask'];scores=d[f'{camera}_score']
   candidates=[]
   for j,(m,s) in enumerate(zip(masks,scores)):
    area=m.sum();p=m[306:446,114:210].mean();q=m[230:300,120:195].mean();r=m[470:650,116:200].mean()
    if n==475 and camera==6:continue
    if n==170 and camera==30 and area>41500:continue
    if n==170 and camera==0 and area<37000:continue
    if n==170 and camera==18:
     if p>.32 or area<12000 or m[400:655,100:210].mean()<.26 or m[:300].sum()>3000:continue
    elif n==170 and camera==15:
     if p<.28 or area>33000:continue
    elif p<.56 or area>52500 or area<16200:continue
    if m[:188].sum()>2500:continue
    if n==475 and camera==9 and area>36500:continue
    candidates.append((float(s*p if camera!=18 or n!=170 else s),j,m))
   if not candidates:continue
   score,j,m=max(candidates,key=lambda a:a[0]);w=(.15+score)**1.5*(4.2 if tag.startswith('native') else 1.2 if tag.startswith('ms') else 0.5)
   sel.setdefault(camera,[]).append((w,m,tag,j))
 for i,s in sorted(sel.items()):
  w=sum(x[0] for x in s)
  stack[i//3]=sum(x[0]*x[1] for x in s)/w
  print(n,i,round(w,2),int(stack[i//3].sum()),' '.join(f'{v[2]}.{v[3]}' for v in s))
 hi=np.rint(stack*255).astype('uint8');hi.tofile(f'newmask2x{n}.bin')
 lo=np.rint(hi.reshape(12,384,2,160,2).mean((2,4))).astype('uint8');lo.tofile(f'newmask{n}.bin')
 subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-s','160x384','-pixel_format','gray','-i',f'newmask{n}.bin','-vf','tile=4x3','-frames:v','1',f'preview{n}.png'],check=True)
