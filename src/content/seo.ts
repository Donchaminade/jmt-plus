import { SITE_URL, company, contact, about } from './site'
import { posts } from './blog'

export type Seo = { title: string; description: string; path: string; image?: string; type?: 'website' | 'article'; jsonLd?: object[] }

const pages: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${company.name} · Élevage porcin au Bénin`,
    description: 'JMT PLUS SARL, élevage porcin moderne et durable à Ifangni (Plateau, Bénin) : porcs vivants, viande de porc et compost écologique.',
  },
  '/a-propos': {
    title: `À propos · ${company.name}`,
    description: 'Histoire, vision, mission et valeurs de JMT PLUS SARL, entreprise béninoise d’élevage porcin engagée dans la durabilité.',
  },
  '/notre-ferme': {
    title: `Notre ferme · ${company.name}`,
    description: 'Découvrez la ferme JMT PLUS à Ifangni : infrastructures, méthodes d’élevage, photos et bien-être animal.',
  },
  '/produits': {
    title: `Produits · Porcs, viande et compost · ${company.name}`,
    description: 'Commandez des porcs vivants, de la viande de porc fraîche et du compost écologique auprès de JMT PLUS SARL, au Bénin.',
  },
  '/processus': {
    title: `Processus de production · ${company.name}`,
    description: 'Alimentation, gestion sanitaire, reproduction et transformation du lisier en compost : comment nous produisons chez JMT PLUS.',
  },
  '/expertise': {
    title: `Expertise · ${company.name}`,
    description: 'Nutrition porcine, gestion d’élevage et innovation agricole : les savoir-faire de JMT PLUS SARL.',
  },
  '/blog': {
    title: `Blog · Conseils d’élevage · ${company.name}`,
    description: 'Conseils pour éleveurs, techniques agricoles et actualités de la filière porcine par JMT PLUS SARL.',
  },
  '/partenariats': {
    title: `Partenariats · ${company.name}`,
    description: 'Partenariat agricole, distribution, investissement : collaborez avec JMT PLUS SARL pour une filière porcine durable au Bénin.',
  },
  '/temoignages': {
    title: `Témoignages · ${company.name}`,
    description: 'Ce que disent nos clients, les agriculteurs et nos partenaires de JMT PLUS SARL.',
  },
  '/contact': {
    title: `Contact · ${company.name}`,
    description: 'Contactez JMT PLUS SARL à Ifangni (Plateau, Bénin) par téléphone, WhatsApp ou via le formulaire.',
  },
}

export const routes = Object.keys(pages)
export const allPaths = [...routes, ...posts.map((p) => `/blog/${p.slug}`)]

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: company.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/logo-jmt-plus-vert-512.png`,
    image: `${SITE_URL}/og-image.jpg`,
    slogan: company.slogan,
    description: company.intro,
    telephone: contact.phones.map((p) => p.tel),
    ...(contact.email ? { email: contact.email } : {}),
    foundingDate: about.foundingDate,
    founder: {
      '@type': 'Person',
      name: about.founder.name,
      jobTitle: about.founder.role,
      ...(about.founder.photo ? { image: `${SITE_URL}/images/${about.founder.photo}-800.webp` } : {}),
    },
    openingHoursSpecification: contact.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: contact.address.locality,
      addressRegion: contact.address.region,
      addressCountry: contact.address.countryCode,
    },
    sameAs: contact.socials.map((s) => s.url),
  }
}

export function getSeo(path: string): Seo {
  const clean = path.replace(/\/+$/, '') || '/'
  if (clean.startsWith('/blog/')) {
    const post = posts.find((p) => `/blog/${p.slug}` === clean)
    if (post) {
      return {
        title: post.title.length > 46 ? `${post.title} · JMT PLUS` : `${post.title} · ${company.name}`,
        description: post.excerpt,
        path: clean,
        image: `/images/${post.cover}-1024.webp`,
        type: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            image: `${SITE_URL}/images/${post.cover}-1024.webp`,
            articleSection: post.category,
            inLanguage: 'fr',
            mainEntityOfPage: `${SITE_URL}${clean}`,
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ],
      }
    }
  }
  const p = pages[clean]
  if (!p) return { title: `Page introuvable · ${company.name}`, description: pages['/'].description, path: clean }
  return { ...p, path: clean, type: 'website' }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headHtml(seo: Seo, opts: { noindex?: boolean } = {}) {
  const url = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`
  const img = `${SITE_URL}${seo.image ?? '/og-image.jpg'}`
  const ld = [organizationLd(), ...(seo.jsonLd ?? [])]
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    opts.noindex ? `<meta name="robots" content="noindex" />` : `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(company.name)}" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:type" content="${seo.type ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
