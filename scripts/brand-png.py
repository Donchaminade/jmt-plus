"""Exporte les PNG transparents du logo et les favicons depuis les SVG (Chrome headless)."""
from playwright.sync_api import sync_playwright
import pathlib
P=pathlib.Path('public')
jobs=[('brand/logo-mark.svg','brand/logo-jmt-plus-vert-1024.png',1024),('brand/logo-mark.svg','brand/logo-jmt-plus-vert-512.png',512),
('brand/logo-mark-white.svg','brand/logo-jmt-plus-blanc-1024.png',1024),('brand/logo-mark-white.svg','brand/logo-jmt-plus-blanc-512.png',512),
('favicon.svg','favicon-32.png',32),('favicon.svg','favicon-16.png',16),('favicon.svg','apple-touch-icon.png',180),('favicon.svg','icon-192.png',192),('favicon.svg','icon-512.png',512)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for src,out,w in jobs:
        svg=(P/src).read_text()
        import re
        vb=list(map(float,re.search(r'viewBox="([^"]+)"',svg).group(1).split())); h=round(w*vb[3]/vb[2])
        pg=b.new_page(viewport={'width':w,'height':h})
        pg.set_content(f'<html><body style="margin:0;background:transparent"><div style="width:{w}px;height:{h}px">{svg.replace("<svg ",f"<svg width=\"{w}\" height=\"{h}\" ")}</div></body></html>')
        pg.screenshot(path=str(P/out),omit_background=True); pg.close()
    b.close()
print('ok')
