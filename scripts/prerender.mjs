// Prérendu statique : génère un HTML complet (contenu + balises SEO) pour chaque route.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, allPaths, getSeo, headHtml, SITE_URL } = await import(path.resolve('dist-ssr/entry-server.js'))

// La classe "js" est posée avant le premier rendu pour éviter un flash des blocs animés.
const boot = `<script>document.documentElement.classList.add('js')</script>`

function write(route, html) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}

for (const route of allPaths) {
  const app = render(route)
  const head = headHtml(getSeo(route)) + '\n    ' + boot
  write(route, template.replace('<!--head-->', head).replace('<!--app-->', app))
}
// 404
const nf = render('/404-introuvable')
fs.writeFileSync(path.join(dist, '404.html'), template.replace('<!--head-->', headHtml(getSeo('/404'), { noindex: true }) + '\n    ' + boot).replace('<!--app-->', nf))

// sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10)
const urls = allPaths.map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><changefreq>${r.startsWith('/blog') ? 'weekly' : 'monthly'}</changefreq><priority>${r === '/' ? '1.0' : '0.7'}</priority></url>`)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`Prérendu : ${allPaths.length} pages + 404, sitemap.xml, robots.txt`)
