"""Vectorise le logo JMT PLUS (aigle) sans fond blanc : SVG vert, blanc et monochrome.
Nécessite : pip install potracer pillow numpy. Source : image-sources/logo-original.jpeg"""
import potrace, numpy as np
from PIL import Image
im=Image.open('image-sources/logo-original.jpeg').convert('RGB')
W,H=im.size; S=4
big=im.resize((W*S,H*S),Image.LANCZOS)
a=np.asarray(big).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
from PIL import ImageFilter
gs=np.clip((255-r)/254.0,0,1)  # green-ness: white=0, green/red non-white
# non-white amount (covers green and red)
nw=np.clip((255-np.minimum(np.minimum(r,g),b).astype(float)) /200.0,0,1)
def soft(m,rad):
    return np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(rad))).astype(float)/255
gfull=soft(nw,5.5)>0.5
redm=np.clip(((r-g)-40)/80.0,0,1)
red=soft(redm,2.0)>0.5
def trace(mask):
    p=potrace.Bitmap(~mask).trace(turdsize=30,alphamax=1.25,opticurve=True,opttolerance=1.0)
    d=[]
    for c in p:
        s=c.start_point; d.append(f"M{s.x/S:.2f} {s.y/S:.2f}")
        for seg in c.segments:
            if seg.is_corner: d.append(f"L{seg.c.x/S:.2f} {seg.c.y/S:.2f}L{seg.end_point.x/S:.2f} {seg.end_point.y/S:.2f}")
            else: d.append(f"C{seg.c1.x/S:.2f} {seg.c1.y/S:.2f} {seg.c2.x/S:.2f} {seg.c2.y/S:.2f} {seg.end_point.x/S:.2f} {seg.end_point.y/S:.2f}")
        d.append("Z")
    return "".join(d)
gd=trace(gfull); rd=trace(red)
ys,xs=np.where(gfull); x0,x1,y0,y1=xs.min()/S,xs.max()/S,ys.min()/S,ys.max()/S
pad=4; vb=f"{x0-pad:.0f} {y0-pad:.0f} {x1-x0+2*pad:.0f} {y1-y0+2*pad:.0f}"
print(vb,len(gd),len(rd))
def svg(gc,rc): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><path fill="{gc}" fill-rule="evenodd" d="{gd}"/><path fill="{rc}" d="{rd}"/></svg>\n'
open('public/brand/logo-mark.svg','w').write(svg('#017F36','#E63337'))
open('public/brand/logo-mark-white.svg','w').write(svg('#FFFFFF','#E63337'))
open('public/brand/logo-mark-mono.svg','w').write(svg('currentColor','currentColor'))
