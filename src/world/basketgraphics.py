"""Build the two goals' upholstery atlas from the shared calibrated court mosaic."""
from pathlib import Path
import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw, ImageFont

here = Path(__file__).resolve().parent
floor = cv.imread(str(here/'floor.jpg'))[:, :, ::-1].copy()
atlas = np.full((2048, 2048, 3), 25, np.uint8)
rng = np.random.default_rng(122)
# The same two prints appear at much higher resolution on the hardwood.
li = floor[2750:2885, 1010:1290].mean(2)
li = np.clip((131-li)/62, 0, 1)
tiger = cv.rotate(floor[3030:3390, 1570:1830], cv.ROTATE_90_CLOCKWISE)
tiger_mask = np.clip((np.ptp(tiger.astype(float), 2)-34)/43, 0, 1)
tiger = np.clip(tiger.astype(float)*[1.13, .95, .71], 0, 255)
yellow = [230, 236, 47]


def stamp(panel, mask, color, rect):
    x, y, w, h = rect
    m = cv.resize(mask, (w, h), interpolation=cv.INTER_CUBIC).clip(0, 1)[:, :, None]
    if isinstance(color, np.ndarray):
        color = cv.resize(color, (w, h), interpolation=cv.INTER_CUBIC)
    area = panel[y:y+h, x:x+w]
    area[:] = area*(1-m) + color*m


def tile(x, y, w, h, color, polygon=None, contrast=1, stitch=True):
    """Embossed vinyl, a stitched boundary and soft shadow at folded edges."""
    panel = atlas[y:y+h, x:x+w]
    mask = np.zeros((h, w), np.uint8)
    cv.fillPoly(mask, [np.int32(polygon or [[1, 1], [1, h-2], [w-2, h-2], [w-2, 1]])], 1)
    d = cv.distanceTransform(mask, cv.DIST_L2, 5)
    v, u = np.mgrid[0:h, 0:w]
    def grain(n):
        return cv.resize(rng.standard_normal((max(2,h//n),max(2,w//n))), (w,h), interpolation=cv.INTER_CUBIC)
    waves = grain(2)*.016 + grain(5)*.015 + grain(32)*.022 + grain(108)*.026
    fold = np.sin(d*.73 + grain(44)*3 + .06*u)*np.exp(-d/26)*.09
    lighting = (1-.21*v/h + .029*np.sin(u/43) + .057*np.cos(u/95 + v/157))
    lighting = 1 + contrast*(lighting-1+fold) - .24*np.exp(-d/17) + .14*np.exp(-((d-4)/2)**2)
    if stitch:
        lighting += np.exp(-((d-9)/1.4)**2)*(-.16+.12*np.sin(.92*(u+v)))
    value = np.array(color)*(lighting+.57*waves)[:,:,None]
    value += (rng.standard_normal((h,w))*2.0 + grain(3)*1.26 + grain(16)*1.3)[:,:,None]
    panel[:] = np.clip(value, 0, 255)
    return panel


panel = tile(0,0,600,1024,[38,37,47],[(3,1022),(3,543),(101,395),(101,125),(161,2),
             (439,2),(499,125),(499,395),(597,543),(597,1022)],1.43)
stamp(panel,li,[233,101,54],(163,428,274,132))
panel = tile(640,0,1408,432,yellow,[(1,3),(369,3),(497,60),(1368,60),(1406,93),(1406,430),(1,430)],.74)
sideB = cv.flip(panel, 1)
font_path = '/System/Library/Fonts/STHeiti Medium.ttc'
mask = Image.new('L',(540,162))
font = ImageFont.truetype(font_path,124)
ImageDraw.Draw(mask).text((270,73),'金陵体育',anchor='mm',font=font,fill=255,stroke_width=2)
for i, surface in enumerate([panel,sideB]):
    stamp(surface,tiger_mask,tiger,(100 if i==0 else 846,99,462,280))
    stamp(surface,np.asarray(mask)/255.,[184,90,24],(896 if i==0 else 86,174,426,122))
atlas[1408:1716,1040:2048] = cv.resize(sideB,(1008,308),interpolation=cv.INTER_AREA)
panel = tile(640,448,1408,532,[64,74,86],[(1,344),(153,344),(750,3),(1240,3),(1406,440),(1223,528),(1,480)])
panel = tile(0,1040,1536,350,yellow,contrast=.77)
# The two straps cast narrow soft shadows on the protective strip.
y,x = np.mgrid[0:350,0:1536]
for at,slope in [(612,-.96),(1169,.214)]:
    distance = x - at - y*slope
    shadow = 1 - .17*np.exp(-(distance/19)**2) - .066*np.exp(-(distance/47)**2)
    panel[:] = panel*shadow[:,:,None]
panel = tile(0,1408,1024,288,yellow,contrast=.95)
# Equipment maker's wordmark visible on both sides of the arm.
mask = Image.new('L',(550,265))
font = ImageFont.truetype(font_path,248)
ImageDraw.Draw(mask).text((271,128),'金陵',anchor='mm',font=font,fill=255,stroke_width=4)
ink = cv.warpAffine(np.asarray(mask),np.array([[1.,-.32,85.],[0.,1.,0.]]),(644,265))
cv.line(ink,(4,249),(639,249),255,7)
stamp(panel,ink/255.,[38,37,46],(221,65,580,152))
panel = tile(1040,1728,992,320,yellow,contrast=.68)
stamp(panel,tiger_mask,tiger,(105,34,782,253))
tile(0,1728,1024,320,[233,232,231],contrast=.71,stitch=False)
cv.imwrite(str(here/'basketPrint.jpg'),atlas[:,:,::-1],[cv.IMWRITE_JPEG_QUALITY,90])
