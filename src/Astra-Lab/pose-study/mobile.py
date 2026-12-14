"""Build from the checked measurements with uv run --with reportlab python mobile.py."""
import json
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

D = Path(__file__).resolve().parent
out = D.parents[1] / "output/pdf/White-9-pose-study.pdf"
out.parent.mkdir(parents=True, exist_ok=True)
data = json.loads((D / "metrics.json").read_text())
scan = json.loads((D / "sequence.json").read_text())["overall"]
samples = {r["n"]:r for r in data["samples"]}
W, H = 360, 620
c = Canvas(str(out),pagesize=(W,H))
c.setTitle("White #9 | One skeleton across the replay")
c.setAuthor("Astra Replay Lab")
dark, paper, ink, dim, mint, orange, edge = map(HexColor, (
    "#080F15","#213440","#F1F7FD","#AEC2CE","#70F3CF","#FFAD67","#2C404D"))
bold, regular = "Helvetica-Bold","Helvetica"


def text(x, y, s, size=12, color=ink, font=regular, right=False):
    c.setFont(font, size)
    c.setFillColor(color)
    w = c.stringWidth(s, font, size)
    assert (x-w if right else x) >= 0 and (x if right else x+w) <= W, s
    (c.drawRightString if right else c.drawString)(x,H-y,s)


def paragraph(y, s, size=12, color=dim):
    for line in simpleSplit(s, regular, size, 320):
        text(20,y,line,size,color)
        y += size+4
    return y


def rule(y):
    c.setStrokeColor(edge)
    c.setLineWidth(.6)
    c.line(20,H-y,340,H-y)


def page(n, title, meta):
    c.setFillColor(dark)
    c.rect(0,0,W,H,fill=1,stroke=0)
    c.setStrokeColor(mint)
    c.setLineWidth(4)
    for x in [21,28,35]:
        c.line(x,H-30,x+5,H-19)
    text(47,30,"ASTRA",15,ink,"Helvetica-BoldOblique")
    text(107,29,"REPLAY LAB",10,dim,"Courier-Bold")
    text(340,29,"WHITE #9",10,mint,bold,True)
    text(20,71,title,23,ink,bold)
    text(20,92,meta,11,dim)
    rule(108)
    rule(581)
    text(20,602,"BASKETBALL   /   POSE STUDY",10,dim,"Courier-Bold")
    text(340,602,f"0{n}  /  03",10,mint,bold,True)


def panel(x, title, photo, s, arm=None, color=ink):
    text(x,132,title,13,color,bold)
    c.setFillColor(paper)
    c.rect(x,H-372,156,234,fill=1,stroke=0)
    c.drawImage(str(photo),x,H-372,156,234,mask="auto")
    if not arm:
        return
    q = 156/s["w"]
    assert abs(q*s["h"] - 234) < .001
    xy = lambda a,b: (x+a*q,H-138-b*q)
    coords = [xy(a,b) for a,b in s[arm]]
    c.saveState()
    c.setLineCap(1)
    for stroke, width in [(dark,3.4),(color,1.65)]:
        c.setStrokeColor(stroke)
        c.setLineWidth(width)
        for i,j in [(0,1),(0,2),(1,3),(2,4),(3,5),(0,6),(1,7),(6,7),(6,8),(7,9),(8,10),(9,11)]:
            c.line(*coords[i],*coords[j])
    c.setFillColor(color)
    c.setStrokeColor(dark)
    c.setLineWidth(.8)
    for a,b in coords:
        c.circle(a,b,2.1,fill=1)
    for a,b,conf in s["points"]:
        if conf>=.5:
            for stroke, width in [(dark,2.4),(ink,1.2)]:
                c.setStrokeColor(stroke)
                c.setLineWidth(width)
                c.circle(*xy(a,b),3.4)
    c.restoreState()
    text(x,401,f"{s[arm+'Forearms'][0]:.1f} cm",21,color,bold)
    text(x,418,"Left forearm in 3D",11,dim)


page(1,"One skeleton for White #9","Camera 01   /   20.48 seconds   /   Frame 512")
p = D / "cache/sensor-512.png"
panel(20,"Current rig",p,samples[512],"rig",orange)
panel(184,"Fixed skeleton",p,samples[512],"fit",mint)
paragraph(444,"White rings mark joints Apple Vision estimated from the photo with confidence of at least 0.50.",11)
rule(477)
paragraph(500,"The ball grip pulled the left wrist toward the elbow. Fixing the bone length keeps the forearm intact, but the wrists still miss the estimated positions.",12,ink)
paragraph(560,"Both lengths are model estimates.",11)
c.showPage()

page(2,"The same pose in 3D","Camera 01   /   18.00 seconds   /   Frame 450")
panel(20,"Reference photo",D.parent/"validation/cache/sensor-450.png",samples[450])
panel(184,"Fitted model",D/"cache/model-450.png",samples[450],color=mint)
text(20,402,"Across the replay",15,ink,bold)
text(265,402,"Current",11,orange,bold,True)
text(340,402,"Fixed",11,mint,bold,True)
original = data["original"]
for y,title,detail,a,b in [
    (430,"Mean joint error",f"{scan['points']:,} joints in {scan['frames']} frames",*(f"{scan[k]['mean']:.2f} px" for k in ["rig","fit"])),
    (483,"Silhouette overlap","Mean across 9 masked frames",*(f"{original[k+'IoU']:.1%}" for k in ["rig","fit"])),
    (536,"Forearm under 10 cm","Frames out of 700",data["rigCollapses"],data["fitCollapses"])
]:
    rule(y-17)
    text(20,y,title,12,ink,bold)
    text(20,y+16,detail,10.5,dim)
    text(265,y+4,str(a),13,orange,bold,True)
    text(340,y+4,str(b),13,mint,bold,True)
c.showPage()

page(3,"How we checked the fit","A 28-second replay at 25 frames per second")
def note(y, title, desc):
    text(20,y,title,14,mint,bold)
    return paragraph(y+20,desc,12,ink)+15

y = note(134,"One set of proportions",
    "We gave equal weight to the generic model and measurements from 325 poses seen by at least eight cameras. We fixed those lengths for all 700 frames.")
y = note(y,"One camera kept out of fitting",
    "We compared 3D joints projected into Camera 01 with Apple Vision estimates. Those estimates can be wrong. Only 228 frames showed a single centred detection with enough confident torso points. None qualified in the final four seconds.")
y = note(y,"What the images show",
    "The 13 offline renders use a generic body and skin. We adjusted the finger target in five poses to keep the wrists in place. The study tests pose and outline. It cannot establish likeness or exact finger contact.")
assert y <= 470
rule(466)
def link(x,y,t,url):
    text(x,y,t,11,mint,bold)
    c.linkURL(url,(x,H-y-2,x+c.stringWidth(t,bold,11),H-y+10),relative=0)
link(20,488,"AVS-VRU Basketball Long360","https://huggingface.co/datasets/BestWJH/VRU_Basketball")
link(276,488,"CC BY 4.0","https://creativecommons.org/licenses/by/4.0/")
paragraph(504,"Jiahao Wu et al. via BestWJH. Adaptations include crops, pose fitting, projection and skeleton overlays.",10.5)
link(20,544,"MakeHuman Community","https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md")
link(168,544,"Aksel by Mindfront","https://static.makehumancommunity.org/assets/assetpacks/skins02.html")
paragraph(560,"CC0 body, weights and skin with a custom uniform.",10.5)
c.save()
