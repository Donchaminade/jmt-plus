"""Captures desktop + mobile de chaque page (Chrome headless) et contrôle des débordements.
Usage : servir dist/ sur http://localhost:4173 puis python3 scripts/screenshots.py"""
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173'
PAGES = [('accueil', '/'), ('a-propos', '/a-propos/'), ('notre-ferme', '/notre-ferme/'), ('produits', '/produits/'),
         ('processus', '/processus/'), ('expertise', '/expertise/'), ('blog', '/blog/'),
         ('article', '/blog/transformer-lisier-porc-en-compost/'), ('partenariats', '/partenariats/'),
         ('temoignages', '/temoignages/'), ('contact', '/contact/')]
VIEWS = [('desktop', {'width': 1440, 'height': 900}, 1), ('mobile', {'width': 390, 'height': 844}, 2)]
only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
report = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for vname, vp, dpr in VIEWS:
        ctx = b.new_context(viewport=vp, device_scale_factor=dpr, locale='fr-FR')
        pg = ctx.new_page()
        errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for name, path in PAGES:
            if only and name not in only: continue
            pg.goto(BASE + path, wait_until='networkidle')
            # fait défiler pour déclencher les apparitions et le chargement paresseux
            h = pg.evaluate('document.body.scrollHeight')
            y = 0
            while y < h:
                pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(120); y += vp['height'] // 2
                h = pg.evaluate('document.body.scrollHeight')
            pg.evaluate('document.querySelectorAll(".reveal").forEach(e=>e.classList.add("is-in"))')
            pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(700)
            over = pg.evaluate('''() => { const W = document.documentElement.clientWidth; const bad = [];
              document.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect();
                if (r.width && (r.right > W + 1 || r.left < -1) && getComputedStyle(el).position !== 'fixed' && !el.closest('[aria-hidden], .overflow-x-auto, .overflow-hidden')) bad.push(el.tagName + '.' + (el.className.baseVal ?? el.className).toString().slice(0, 60)) });
              return { scrollW: document.documentElement.scrollWidth, W, bad: bad.slice(0, 5) } }''')
            pg.screenshot(path=f'docs/screenshots/{name}-{vname}.jpg', full_page=True, type='jpeg', quality=86)
            report.append({'page': name, 'view': vname, 'overflow': over['scrollW'] > over['W'], 'bad': over['bad'], 'errors': errs[:]})
            errs.clear()
        ctx.close()
    b.close()
print(json.dumps([r for r in report if r['overflow'] or r['bad'] or r['errors']], indent=1, ensure_ascii=False) or 'ok')
print('captures :', len(report))
