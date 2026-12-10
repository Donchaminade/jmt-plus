# JMT PLUS SARL · Site vitrine

Nouveau site de **JMT PLUS SARL**, entreprise d’élevage porcin à Ifangni (Plateau, Bénin) : porcs vivants, viande de porc et compost écologique.

> ⭐ **Le projet vous plaît ? Laissez une étoile et forkez le dépôt !** ⭐ Star & Fork

![Accueil desktop](docs/screenshots/accueil-desktop.jpg)

## Pages
| Page | Route |
|---|---|
| Accueil | `/` |
| À propos | `/a-propos` |
| Notre ferme | `/notre-ferme` |
| Produits | `/produits` |
| Processus de production | `/processus` |
| Expertise | `/expertise` |
| Blog (+ articles) | `/blog`, `/blog/:slug` |
| Partenariats | `/partenariats` |
| Témoignages | `/temoignages` |
| Contact | `/contact` |

## Charte
- Blanc et vert dominants, rouge en accent (~10 %, boutons « Commander » uniquement)
- Vert logo `#017F36` · vert profond `#0B3D22` · surface douce `#EEF6F0` · rouge CTA `#D32F2F` · rouge logo `#E63337` · texte `#101713`
- Police : Plus Jakarta Sans (déjà utilisée sur le site actuel)
- Logo vectorisé sans fond : `public/brand/` (SVG vert, SVG blanc, SVG monochrome, PNG transparents 512/1024), favicons dans `public/`

## Stack
React 19 · Vite · TypeScript · Tailwind CSS v4 · React Router, avec **prérendu statique** de chaque page (HTML complet pour le SEO), `sitemap.xml`, `robots.txt`, Open Graph et données structurées `Organization/LocalBusiness`.

## Modifier les contenus
- Textes, coordonnées, produits, témoignages : `src/content/site.ts`
- Articles du blog (Markdown simple) : `src/content/blog.ts`
- Contenus à fournir par le client : [`docs/CONTENU-A-FOURNIR.md`](docs/CONTENU-A-FOURNIR.md)
- Formulaire (WhatsApp par défaut, e-mail optionnel) : [`docs/FORMULAIRE.md`](docs/FORMULAIRE.md)

## Développement
```bash
npm install
npm run dev      # développement
npm run build    # build + prérendu dans dist/
```
Images : `python3 scripts/images.py` (retouche + export AVIF/WebP responsive). Règle : une image générée n’apparaît qu’une seule fois sur le site (les vraies photos du client peuvent être répétées) ; vérification après `npm run build` : `npm run check:images`. Captures : `python3 scripts/screenshots.py`.

## Captures
| Desktop | Mobile |
|---|---|
| ![Accueil](docs/screenshots/accueil-desktop.jpg) | ![Accueil mobile](docs/screenshots/accueil-mobile.jpg) |
| ![Héros, image 1](docs/screenshots/hero-desktop-1.jpg) | ![Héros mobile, image 2](docs/screenshots/hero-mobile-2.jpg) |
| ![Héros, image 3](docs/screenshots/hero-desktop-3.jpg) | ![Héros mobile, image 3](docs/screenshots/hero-mobile-3.jpg) |
| ![Produits](docs/screenshots/produits-desktop.jpg) | ![Produits mobile](docs/screenshots/produits-mobile.jpg) |
| ![Notre ferme](docs/screenshots/notre-ferme-desktop.jpg) | ![Menu mobile](docs/screenshots/menu-mobile.jpg) |
| ![Contact](docs/screenshots/contact-desktop.jpg) | ![Contact mobile](docs/screenshots/contact-mobile.jpg) |

Toutes les captures (11 pages × desktop/mobile) sont dans [`docs/screenshots/`](docs/screenshots/).

---

⭐ **Star & Fork** si ce travail vous inspire. Réalisé par [Donchaminade](https://github.com/Donchaminade).

## Déploiement
- Les pushs sur `main` ne déclenchent **pas** de déploiement automatique (`vercel.json` → `git.deploymentEnabled.main = false`) : la mise en production se fait uniquement après validation.
- Les aperçus (preview) sont générés depuis la branche `apercu`.
- Production : https://jmt-plus.vercel.app (projet Vercel `jmt-plus`). Le domaine de production est public ; les aperçus restent protégés.

### Bascule vers le domaine définitif (ex. jmtplus.gdsc-ul.com)
1. Dans `src/content/site.ts`, remplacer la seule constante `SITE_URL` par le nouveau domaine (sans `/` final). Elle alimente les liens canoniques, le sitemap, le robots.txt, les balises OG/Twitter et le JSON-LD.
2. Commit, puis redéployer en production.
3. Dans Vercel (projet `jmt-plus` → Settings → Domains), ajouter le domaine, puis mettre à jour le DNS chez le registraire selon les valeurs indiquées par Vercel (CNAME `cname.vercel-dns.com` pour un sous-domaine).
4. Optionnel : rediriger `jmt-plus.vercel.app` vers le nouveau domaine, et soumettre le nouveau sitemap dans Google Search Console.
