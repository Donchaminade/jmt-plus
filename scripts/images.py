"""Pipeline images JMT PLUS : retouche + export responsive WebP/AVIF.
Usage : placer les originaux dans image-sources/ (non versionné) puis python3 scripts/images.py
  image-sources/generes/<nom>.jpg   visuels d'illustration
  image-sources/ferme/<fichier>.png photos réelles fournies par le client
  image-sources/hero/<nom>.jpg      visuels du carrousel d'accueil (16:9)
  image-sources/fondateur/fondateur.png  portrait officiel du fondateur (recadré en 4:5, visage non modifié)"""
import json, os
from PIL import Image, ImageOps, ImageEnhance, ImageFilter
import pathlib
BASE=pathlib.Path(os.environ.get('IMAGE_SOURCES','image-sources'))
G=str(BASE/'generes')+'/'
R=str(BASE/'ferme')+'/'
H=str(BASE/'hero')+'/'
SRC={
 # visuels générés (rendu photo réaliste)
 'hero-ferme':(G+'hero-ferme.jpg',[768,1280,1920],None),
 'truie-porcelets':(G+'truie-porcelets.jpg',[480,800,1200],None),
 'compost':(G+'compost.jpg',[480,800,1200],None),
 'viande-porc':(G+'viande-porc.jpg',[480,800,1200],None),
 'hygiene-enclos':(G+'hygiene-enclos.jpg',[480,800,1200],None),
 'porcs-vivants':(G+'porcs-vivants.jpg',[480,800,1200],None),
 'alimentation':(G+'alimentation.jpg',[480,800,1200],None),
 'gestion-sanitaire':(G+'gestion-sanitaire.jpg',[480,800,1200],None),
 'innovation':(G+'innovation.jpg',[480,800,1200],None),
 # visuels générés supplémentaires : un visuel = un seul emplacement sur le site (voir scripts/check-images-uniques.mjs)
 'accueil-porcelet-bras':(G+'accueil-porcelet-bras.jpg',[480,800,1024],None),
 'accueil-boucherie':(G+'accueil-boucherie.jpg',[480,800,1024],None),
 'accueil-compost-sacs':(G+'accueil-compost-sacs.jpg',[480,800,1024],None),
 'ferme-pediluve':(G+'ferme-pediluve.jpg',[480,768],None),
 'ferme-abreuvoir':(G+'ferme-abreuvoir.jpg',[480,800,1024],None),
 'a-propos-panorama':(G+'a-propos-panorama.jpg',[768,1024],None),
 'process-tamisage':(G+'process-tamisage.jpg',[480,800,1024],None),
 'expertise-equipe':(G+'expertise-equipe.jpg',[480,800,1024],None),
 'expertise-nutrition':(G+'expertise-nutrition.jpg',[480,800,1024],None),
 'expertise-pesee':(G+'expertise-pesee.jpg',[480,800,1024],None),
 'partenariats-visite':(G+'partenariats-visite.jpg',[480,800,1024],None),
 'blog-biosecurite-entree':(G+'blog-biosecurite-entree.jpg',[480,800,1024],None),
 'blog-compost-andains':(G+'blog-compost-andains.jpg',[480,800,1024],None),
 'blog-ppa-barriere':(G+'blog-ppa-barriere.jpg',[480,800,1024],None),
 'article-biosecurite-lavage':(G+'article-biosecurite-lavage.jpg',[768,1024],None),
 'article-compost-potager':(G+'article-compost-potager.jpg',[768,1024],None),
 'article-ppa-desinfection':(G+'article-ppa-desinfection.jpg',[768,1024],None),
 # carrousel du héros (visuels générés, 16:9)
 'hero-ferme-aube':(H+'hero-ferme-aube.jpg',[768,1280,1920],None),
 'hero-porcelets':(H+'hero-porcelets.jpg',[768,1280,1920],None),
 'hero-eleveur':(H+'hero-eleveur.jpg',[768,1280,1920],None),
 'hero-compost':(H+'hero-compost.jpg',[768,1280,1920],None),
 'hero-viande':(H+'hero-viande.jpg',[768,1280,1920],None),
 # vraies photos de la ferme (client), retouchées
 'ferme-enclos':(R+'ferme-enclos.png',[480,800,1040],None),
 'ferme-porc-enclos':(R+'ferme-porc-enclos.png',[480,800,1040],None),
 'ferme-truie-porcelets':(R+'ferme-truie-porcelets.png',[480,720],None),
 'ferme-soigneur':(R+'ferme-soigneur.png',[400,468],None),
 'ferme-soigneur-2':(R+'ferme-soigneur-2.png',[400,468],None),
 'ferme-nettoyage':(R+'ferme-nettoyage.png',[400,468],None),
}
def retouch(im, real):
    im=im.convert('RGB')
    if real:
        # balance des gris douce + contraste automatique
        import numpy as np
        a=np.asarray(im).astype(float); m=a.reshape(-1,3).mean(0); g=m.mean()
        a=a*(0.6+0.4*(g/m)); im=Image.fromarray(a.clip(0,255).astype('uint8'))
        im=ImageOps.autocontrast(im,cutoff=1)
        im=ImageEnhance.Color(im).enhance(1.10)
        im=ImageEnhance.Brightness(im).enhance(1.04)
        im=im.filter(ImageFilter.MedianFilter(3))
        im=im.filter(ImageFilter.UnsharpMask(radius=1.6,percent=90,threshold=2))
    else:
        im=ImageOps.autocontrast(im,cutoff=0.3)
        im=ImageEnhance.Color(im).enhance(1.03)
        im=im.filter(ImageFilter.UnsharpMask(radius=1.2,percent=50,threshold=2))
    return im
# Portrait du fondateur (facultatif) : recadrage 4:5 centré, haut du cadre conservé ; seules
# des corrections globales légères sont appliquées (aucune retouche du visage).
FOUNDER=BASE/'fondateur'/'fondateur.png'
if FOUNDER.exists():
    SRC['fondateur']=(str(FOUNDER),[400,800],None)
FOUNDER_CENTER_X=0.48   # centre horizontal du visage (fraction de la largeur)
FOUNDER_TOP_AIR=0.09    # fond uni ajouté au-dessus de la tête (fraction de la hauteur)
def crop_4_5(im):
    """Portrait 4:5 : prolonge le fond uni au-dessus de la tête (couleur échantillonnée sur la
    bande supérieure), puis recadre en 4:5 centré sur le visage. Le sujet n'est pas modifié."""
    import numpy as np
    w,h=im.size
    top=np.asarray(im.crop((0,0,w,max(4,h//60)))).reshape(-1,3)
    bg=tuple(int(v) for v in np.median(top,axis=0))
    pad=round(h*FOUNDER_TOP_AIR)
    canvas=Image.new('RGB',(w,h+pad),bg); canvas.paste(im,(0,pad))
    W,H=canvas.size; nw=min(W,round(H*0.8))
    x=min(max(0,round(W*FOUNDER_CENTER_X-nw/2)),W-nw)
    if nw<round(H*0.8):  # image trop étroite : on coupe le bas plutôt que les côtés
        H=round(nw/0.8)
    return canvas.crop((x,0,x+nw,H))
manifest={}
out='public/images'
for name,(path,widths,_) in SRC.items():
    real=path.startswith(R)
    im=retouch(Image.open(path),real)
    if name=='fondateur': im=crop_4_5(im)
    w0,h0=im.size; manifest[name]={'w':w0,'h':h0,'widths':widths}
    for w in widths:
        h=round(h0*w/w0)
        r=im.resize((w,h),Image.LANCZOS)
        if w>w0: r=r.filter(ImageFilter.UnsharpMask(radius=1,percent=40,threshold=2))
        r.save(f'{out}/{name}-{w}.webp','WEBP',quality=80,method=6)
        r.save(f'{out}/{name}-{w}.avif','AVIF',quality=55,speed=6)
# image Open Graph 1200x630
im=retouch(Image.open(SRC['hero-ferme'][0]),False)
w0,h0=im.size; tw,th=1200,630; s=max(tw/w0,th/h0); r=im.resize((round(w0*s),round(h0*s)),Image.LANCZOS)
l=(r.width-tw)//2; t=(r.height-th)//2; r.crop((l,t,l+tw,t+th)).save('public/og-image.jpg',quality=85)
json.dump(manifest,open('src/content/images.json','w'),indent=1)
print('ok',len(manifest))
