from find import *
from pathlib import Path
root=Path('/tmp/astra-ref-study')
picks=[(3,170),(3,475),(21,140),(3,416),(3,440),(3,495),(21,232),(3,32),(21,139),(21,177),(3,400),(21,162)]
rows=[]
for i,n in picks:
 v=g.court(g.C[i])-h[n]
 dx=np.cross(v,[0,1,0]);dx/=np.linalg.norm(dx)
 w=np.linalg.norm(np.diff(g.pin(i,[h[n]+.08*dx,h[n]-.08*dx]),axis=0))
 shoulder=P[n,[5,6]].mean(0)
 hip=P[n,[11,12]].mean(0)
 feet=P[n,[15,16]].mean(0)
 uv=g.pin(i,[h[n],shoulder,hip,feet,P[n,15],P[n,16], P[n,0]])
 u=(uv[1]+uv[2])*.5
 oh=round(w/.16*2.35/4)*4
 ow=oh//2
 x,y=np.rint(np.array([u[0]-ow*.5,uv[0,1]-.185*oh])/2).astype(int)*2
 name=f'v{i}-{n}.png'
 rows.append(dict(cam=i,n=n,w=round(w,2),pix=ow,x=x.item(),y=y.item(),src=name,uv=np.round((uv-[x,y])/ow,4).tolist()))
 print(f'ffmpeg -hide_banner -loglevel error -threads 2 -ss {n/25:.2f} -i /tmp/long-inspect/view_{i:03d}.mp4 -frames:v 1 -vf crop={ow}:{oh}:{x}:{y} -y /tmp/astra-ref-study/pub/{name}')
(root/'refs.json').write_text(json.dumps(rows))
(root/'pub/alt.html').write_text('<meta charset=utf-8><style>body{margin:0;background:#101523;color:#ddd;font:15px system-ui;display:grid;grid-template-columns:repeat(6,200px)}img{width:199px}div{text-align:center}</style>'+''.join(f'<div>{r["cam"]} / {r["n"]} • {r["w"]} px<img src="{r["src"]}"></div>' for r in rows))
