#!/usr/bin/env node
/**
 * Vérifie, sur le build prérendu (dist/), qu'aucune image GÉNÉRÉE n'apparaît deux fois sur le site.
 * - Une « image » = sa source de base (nom sans suffixe de taille : hero-ferme-768.webp → hero-ferme).
 *   Deux tailles ou deux recadrages de la même source comptent donc comme un doublon.
 * - Les vraies photos (client + portrait du fondateur) sont exemptées : liste REAL ci-dessous.
 * - Le carrousel n'est prérendu qu'avec sa 1re image : les autres diapositives sont lues dans src/pages/Home.tsx.
 * - Hors périmètre : og-image, favicons, logo.
 * Usage : node scripts/check-images-uniques.mjs   (après `npm run build`) ; code de sortie 1 en cas de doublon.
 */
import fs from 'node:fs'
import path from 'node:path'

const DIST = 'dist'
const REAL = new Set(['ferme-enclos', 'ferme-porc-enclos', 'ferme-truie-porcelets', 'ferme-soigneur', 'ferme-soigneur-2', 'ferme-nettoyage', 'fondateur'])

const pages = []
const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) {
  const p = path.join(d, f.name)
  if (f.isDirectory()) { if (!['assets', 'images', 'brand'].includes(f.name)) walk(p) }
  else if (f.name.endsWith('.html')) pages.push(p)
} }
walk(DIST)

// emplacements : base -> [{page, kind}]
const slots = new Map()
const add = (base, where) => { if (!slots.has(base)) slots.set(base, []); slots.get(base).push(where) }
const baseOf = (u) => u.replace(/^.*\/images\//, '').replace(/-\d+\.(avif|webp|jpg|png)$/, '')

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8')
  const page = '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\.html$/, '')
  // une balise <picture>/<img> = un emplacement ; on déduplique les tailles d'un même emplacement
  const body = html.replace(/<head[\s\S]*?<\/head>/, '').replace(/<script[\s\S]*?<\/script>/g, '')
  const re = /<picture\b[\s\S]*?<\/picture>|<img\b[^>]*>/g
  let m
  while ((m = re.exec(body))) {
    const bases = new Set([...m[0].matchAll(/\/images\/[^\s"',]+/g)].map((x) => baseOf(x[0])))
    for (const b of bases) add(b, `${page}`)
  }
}
// diapositives du carrousel (seule la 1re est dans le HTML) : on ajoute les suivantes
const home = fs.readFileSync('src/pages/Home.tsx', 'utf8')
const slidesBlock = home.match(/heroSlides\s*=\s*\[([\s\S]*?)\n\]/)?.[1] ?? ''
const slides = [...slidesBlock.matchAll(/name:\s*'([^']+)'/g)].map((x) => x[1])
slides.forEach((s, i) => { if (i > 0) add(s, '/ (carrousel, diapo ' + (i + 1) + ')') })
// images appelées par le contenu mais rendues côté client uniquement (galerie agrandie = vraies photos) : ignorées

let bad = 0
const rows = [...slots.entries()].sort()
for (const [base, where] of rows) {
  const real = REAL.has(base)
  const dup = !real && where.length > 1
  if (dup) bad++
  console.log(`${dup ? 'DOUBLON' : real ? 'réelle  ' : 'unique  '} ${base.padEnd(24)} ×${where.length}  ${where.join(', ')}`)
}
// fichiers : chaque image référencée doit exister dans dist/images, et deux sources différentes ne doivent pas être identiques
import crypto from 'node:crypto'
const files = fs.readdirSync(path.join(DIST, 'images'))
const byHash = new Map()
for (const [base] of rows) {
  const f = files.filter((x) => x.startsWith(base + '-') && /^\d+\.webp$/.test(x.slice(base.length + 1)))
  if (!f.length) { console.log(`MANQUANT ${base} : aucun fichier dans dist/images`); bad++; continue }
  if (REAL.has(base)) continue
  const h = crypto.createHash('md5').update(fs.readFileSync(path.join(DIST, 'images', f.sort().at(-1)))).digest('hex')
  if (byHash.has(h)) { console.log(`IDENTIQUES ${base} = ${byHash.get(h)} (même contenu sous deux noms)`); bad++ } else byHash.set(h, base)
}
const generated = rows.filter(([b]) => !REAL.has(b)).length
console.log(`\n${generated} images générées, ${rows.length - generated} vraies photos, ${bad} doublon(s).`)
process.exit(bad ? 1 : 0)
