/**
 * CONTENU CENTRAL DU SITE JMT PLUS SARL
 * ------------------------------------------------------------
 * Tous les textes, coordonnées et éléments éditoriaux sont ici.
 * Les éléments marqués « // À REMPLACER par le client » sont provisoires :
 * ils doivent être validés ou remplacés par JMT PLUS SARL avant la mise en production.
 * Les éléments marqués « // Source : site actuel » proviennent de https://jmtplus.gdsc-ul.com
 */

// URL publique du site : sert aux liens canoniques, au sitemap, au robots.txt, aux balises OG et au JSON-LD.
// Bascule de domaine : remplacer cette seule valeur (ex. 'https://jmtplus.gdsc-ul.com'), puis rebâtir et redéployer.
export const SITE_URL = 'https://jmt-plus.vercel.app' // À REMPLACER par le domaine définitif

export const company = {
  name: 'JMT PLUS SARL', // Source : site actuel
  shortName: 'JMT PLUS',
  // Slogan : source site actuel (données structurées). À REMPLACER par le slogan officiel fourni par le client.
  slogan: 'L’excellence porcine au service de votre alimentation.',
  // Accroche : source site actuel (« L’élevage porcin au service du Bénin »).
  tagline: 'L’élevage porcin au service du Bénin',
  // Présentation rapide : reformulée depuis le site actuel. À REMPLACER par la présentation fournie par le client.
  intro:
    'JMT PLUS SARL est une entreprise d’élevage porcin engagée dans la durabilité et l’innovation, au cœur du développement agroalimentaire béninois. Nous élevons des porcs dans de bonnes conditions, valorisons leur viande et transformons le lisier en compost pour une agriculture plus saine.',
  country: 'Bénin',
}

export const contact = {
  // Source : site actuel (page Contact)
  phones: [
    { label: '+229 01 97 82 30 84', tel: '+2290197823084' },
    { label: '+229 01 40 82 36 35', tel: '+2290140823635' },
  ],
  // À REMPLACER par le client : numéro WhatsApp à confirmer (par défaut, le premier numéro du site actuel).
  whatsapp: { label: '+229 01 97 82 30 84', number: '2290197823084' },
  // À REMPLACER par le client : le site actuel affiche « contact@example.com » (adresse factice).
  // Tant que la valeur est null, le site n’affiche pas d’e-mail et renvoie vers le formulaire / WhatsApp.
  email: null as string | null,
  // Source : site actuel
  address: {
    line: 'Commune d’Ifangni, Département du Plateau',
    locality: 'Ifangni',
    region: 'Plateau',
    country: 'République du Bénin',
    countryCode: 'BJ',
  },
  // Position du centre d’Ifangni (OpenStreetMap / Nominatim). À REMPLACER par les coordonnées GPS exactes de la ferme.
  geo: { lat: 6.6806, lng: 2.7183 },
  // À REMPLACER par le client : horaires d’ouverture (ex. 'Lundi – Samedi · 8 h – 18 h'). Masqués tant que null.
  hours: null as string | null,
  socials: [
    // Source : site actuel (page Contact)
    { name: 'Facebook', url: 'https://www.facebook.com/share/1Cn1FhGFAE/' },
  ],
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`

/* ---------------------------------------------------------------- Accueil */

export const homeHighlights = [
  // Source : site actuel (« Notre valeur ajoutée »)
  {
    title: 'Une viande de porc de qualité',
    text: 'Des produits qui répondent à des exigences élevées de qualité et d’hygiène, de la ferme à votre table.',
  },
  {
    title: 'Agriculture circulaire',
    text: 'Le lisier de nos animaux devient un compost biologique qui enrichit les sols des agriculteurs.',
  },
  {
    title: 'Impact social',
    text: 'Nous créons des emplois, notamment pour les jeunes et les femmes, et soutenons les producteurs locaux.',
  },
]

/* --------------------------------------------------------------- À propos */

export const about = {
  // Source : site actuel (page À propos), légèrement reformulé. À REMPLACER / compléter par le client (date de création, étapes clés).
  story: [
    'Fondée pour moderniser l’élevage porcin au Bénin, JMT PLUS SARL a grandi d’une petite exploitation à un acteur engagé de la filière agroalimentaire.',
    'Depuis sa création, l’entreprise a mis en place des pratiques durables d’élevage et de transformation. En valorisant le lisier en compost, elle contribue à la fertilité des terres, à une agriculture plus saine et à la sécurité alimentaire des populations locales.',
  ],
  // À REMPLACER par le client : vision officielle
  vision:
    'Devenir une référence de l’élevage porcin moderne et durable au Bénin, reconnue pour la qualité de ses produits et le respect de l’environnement.',
  // À REMPLACER par le client : mission officielle
  mission:
    'Produire une viande de porc saine et de qualité, valoriser les ressources locales et soutenir l’économie rurale grâce à un modèle d’élevage responsable et circulaire.',
  // À REMPLACER par le client : valeurs officielles
  values: [
    { title: 'Qualité', text: 'Hygiène, traçabilité et rigueur à chaque étape de l’élevage.' },
    { title: 'Respect animal', text: 'Des animaux bien logés, bien nourris et suivis au quotidien.' },
    { title: 'Durabilité', text: 'Rien ne se perd : le lisier devient compost pour les sols.' },
    { title: 'Proximité', text: 'Des relations de confiance avec nos clients et partenaires locaux.' },
  ],
  founder: {
    // Source : données structurées du site actuel (« DibeRebecca »). À REMPLACER : orthographe exacte, titre et biographie à confirmer par le client.
    name: 'Dibe Rebecca',
    role: 'Fondatrice', // À REMPLACER par le client
    // À REMPLACER par le client : biographie et mot de la fondatrice
    bio: 'À l’origine de JMT PLUS SARL, notre fondatrice porte la conviction qu’un élevage porcin moderne, propre et responsable peut nourrir durablement les familles béninoises tout en créant des emplois locaux.',
    // À REMPLACER par le client : photo officielle (aucune photo réelle n’est utilisée pour l’instant)
    photo: null as string | null,
  },
}

/* ------------------------------------------------------------ Notre ferme */

export const farm = {
  location: 'Ifangni, Département du Plateau, Bénin', // Source : site actuel
  // Description générale. À REMPLACER / préciser par le client (surface, capacité, nombre de loges…).
  infrastructures: [
    { title: 'Bâtiments ouverts et ventilés', text: 'Des bâtiments couverts de tôles sur charpente, ouverts sur les côtés pour une aération naturelle adaptée au climat.' },
    { title: 'Loges en béton', text: 'Des loges séparées par des murets en béton, faciles à laver et à désinfecter, pour chaque stade d’élevage.' },
    { title: 'Maternité', text: 'Un espace dédié aux truies et à leurs porcelets, au calme, pour bien démarrer la vie des jeunes animaux.' },
    { title: 'Aire de compostage', text: 'Une zone réservée à la collecte du lisier et à sa transformation en compost.' },
  ],
  methods: [
    { title: 'Alimentation équilibrée', text: 'Des rations adaptées à chaque stade : porcelets, croissance, finition, truies.' },
    { title: 'Nettoyage quotidien', text: 'Les loges sont lavées régulièrement à l’eau par une équipe équipée (gants, masque, bottes).' },
    { title: 'Suivi des animaux', text: 'Observation quotidienne de l’appétit, du comportement et de l’état de santé de chaque lot.' },
    { title: 'Biosécurité', text: 'Accès contrôlé, hygiène du personnel et séparation des lots pour limiter les risques sanitaires.' },
  ],
  welfare: [
    'De l’espace pour se déplacer et se reposer dans chaque loge.',
    'De l’eau propre et une alimentation adaptée chaque jour.',
    'Des bâtiments ombragés et aérés contre la chaleur.',
    'Une manipulation calme et un suivi régulier de la santé.',
  ],
}

/* ---------------------------------------------------------------- Produits */

export type Product = {
  id: string
  name: string
  image: string
  summary: string
  points: string[]
  order: string
}

// Prix et formats : À REMPLACER par le client (aucun prix n’est affiché pour l’instant).
export const products: Product[] = [
  {
    id: 'porcs-vivants',
    name: 'Porcs vivants',
    image: 'porcs-vivants',
    summary: 'Des porcs élevés sur notre ferme, suivis et bien nourris, pour les éleveurs, les charcutiers et les particuliers.',
    points: ['Porcelets sevrés', 'Porcs d’engraissement', 'Reproducteurs (sur demande)', 'Vente à l’unité ou par lot'],
    order: 'Bonjour JMT PLUS, je souhaite commander des porcs vivants. Pouvez-vous m’indiquer les disponibilités et les prix ?',
  },
  {
    id: 'viande-de-porc',
    name: 'Viande de porc',
    image: 'viande-porc',
    summary: 'Une viande fraîche issue de nos élevages, préparée avec soin dans le respect des règles d’hygiène.',
    points: ['Carcasses et demi-carcasses', 'Découpes (côtes, filet, travers…)', 'Commandes pour restaurants et événements', 'Livraison selon zone'],
    order: 'Bonjour JMT PLUS, je souhaite commander de la viande de porc. Pouvez-vous m’indiquer les morceaux disponibles et les prix ?',
  },
  {
    id: 'compost-ecologique',
    name: 'Compost écologique',
    image: 'compost',
    summary: 'Un compost organique issu de la transformation du lisier, pour enrichir naturellement les sols.',
    points: ['Maraîchage et cultures vivrières', 'Jardins et pépinières', 'Vente en sacs ou en vrac', 'Conseils d’utilisation'],
    order: 'Bonjour JMT PLUS, je souhaite commander du compost écologique. Pouvez-vous m’indiquer les formats et les prix ?',
  },
]

/* ------------------------------------------------- Processus de production */

export const processSteps = [
  {
    id: 'alimentation',
    title: 'Alimentation des porcs',
    image: 'alimentation',
    text: 'Chaque lot reçoit une ration équilibrée selon son âge et son stade : énergie, protéines, minéraux et eau propre à volonté. Une bonne alimentation est la base d’une croissance régulière et d’une viande de qualité.',
    points: ['Rations adaptées à chaque stade', 'Eau propre en permanence', 'Matières premières locales (maïs, tourteaux…)'],
  },
  {
    id: 'sanitaire',
    title: 'Gestion sanitaire',
    image: 'gestion-sanitaire',
    text: 'La prévention passe avant tout : nettoyage des loges, hygiène du personnel, contrôle des entrées et suivi vétérinaire. Tout animal suspect est isolé et examiné rapidement.',
    points: ['Nettoyage et désinfection réguliers', 'Suivi vétérinaire', 'Mesures de biosécurité'],
  },
  {
    id: 'reproduction',
    title: 'Reproduction',
    image: 'truie-porcelets',
    text: 'Les truies sont suivies de la saillie à la mise bas. En maternité, les porcelets profitent d’un espace calme et propre jusqu’au sevrage, avant de rejoindre les loges de croissance.',
    points: ['Suivi des truies gestantes', 'Maternité au calme', 'Sevrage progressif des porcelets'],
  },
  {
    id: 'compost',
    title: 'Transformation du lisier en compost',
    image: 'compost',
    text: 'Le lisier est collecté, mélangé à des matières végétales, puis composté et retourné régulièrement jusqu’à maturité. Le résultat : un amendement organique qui nourrit les sols.',
    points: ['Collecte du lisier', 'Compostage et retournements', 'Maturation, tamisage, ensachage'],
  },
]

/* ---------------------------------------------------------------- Expertise */

export const expertise = [
  {
    title: 'Nutrition porcine',
    image: 'alimentation',
    text: 'Formulation de rations équilibrées à partir de matières premières locales, adaptées à chaque stade de production pour optimiser la croissance et la santé.',
    points: ['Rations par stade', 'Valorisation des ressources locales', 'Suivi de la consommation'],
  },
  {
    title: 'Gestion d’élevage',
    image: 'gestion-sanitaire',
    text: 'Organisation des bandes, suivi de la reproduction, hygiène et biosécurité : une conduite d’élevage rigoureuse et documentée au quotidien.',
    points: ['Suivi de reproduction', 'Biosécurité', 'Tenue des registres'],
  },
  {
    title: 'Innovation agricole',
    image: 'innovation',
    text: 'Économie circulaire avec la valorisation du lisier en compost, outils numériques de suivi et amélioration continue de nos pratiques.',
    points: ['Compostage du lisier', 'Suivi numérique', 'Amélioration continue'],
  },
]

/* ------------------------------------------------------------ Partenariats */

export const partnerships = [
  {
    id: 'agricole',
    title: 'Partenariat agricole',
    text: 'Coopératives, maraîchers et éleveurs : échangeons nos savoir-faire, mutualisons des achats d’intrants et développons ensemble l’usage du compost.',
    points: ['Approvisionnement en compost', 'Partage d’expérience', 'Formation et accompagnement'],
  },
  {
    id: 'distribution',
    title: 'Distribution',
    text: 'Boucheries, restaurants, hôtels, supermarchés et revendeurs : bénéficiez d’un approvisionnement régulier en viande de porc et en porcs vivants.',
    points: ['Commandes régulières', 'Volumes adaptés', 'Logistique à convenir'],
  },
  {
    id: 'investissement',
    title: 'Investissement',
    text: 'Investisseurs et institutions : participez au développement d’un élevage porcin durable, créateur d’emplois et ancré dans l’économie locale.',
    points: ['Extension des capacités', 'Transformation et valeur ajoutée', 'Impact social et environnemental'],
  },
]

/* ------------------------------------------------------------- Témoignages */

export type Testimonial = { quote: string; name: string; role: string; group: 'clients' | 'agriculteurs' | 'partenaires' }

// EXEMPLES PROVISOIRES — À REMPLACER par de vrais témoignages fournis par le client (avec accord des personnes).
// Ces textes sont génériques et ne doivent pas être publiés comme de vrais avis.
export const testimonialsAreExamples = true
export const testimonials: Testimonial[] = [
  { group: 'clients', quote: 'Une viande fraîche, bien préparée et livrée à l’heure pour notre événement familial.', name: 'Client particulier', role: 'Exemple — à remplacer' },
  { group: 'clients', quote: 'Un fournisseur sérieux et réactif pour notre restaurant. La qualité est constante.', name: 'Restaurateur', role: 'Exemple — à remplacer' },
  { group: 'agriculteurs', quote: 'Le compost a nettement amélioré la tenue de nos parcelles de légumes.', name: 'Maraîcher', role: 'Exemple — à remplacer' },
  { group: 'agriculteurs', quote: 'Les porcelets achetés étaient en bonne santé et bien suivis. De bons conseils en plus.', name: 'Éleveur', role: 'Exemple — à remplacer' },
  { group: 'partenaires', quote: 'Une collaboration claire et professionnelle, avec des engagements tenus.', name: 'Partenaire distributeur', role: 'Exemple — à remplacer' },
  { group: 'partenaires', quote: 'Une équipe engagée pour une filière porcine locale plus durable.', name: 'Partenaire institutionnel', role: 'Exemple — à remplacer' },
]

/* --------------------------------------------------------------- Navigation */

export const nav = [
  { to: '/', label: 'Accueil' },
  {
    label: 'L’entreprise',
    children: [
      { to: '/a-propos', label: 'À propos', desc: 'Histoire, vision, mission et valeurs' },
      { to: '/expertise', label: 'Expertise', desc: 'Nutrition, gestion d’élevage, innovation' },
      { to: '/temoignages', label: 'Témoignages', desc: 'Clients, agriculteurs et partenaires' },
      { to: '/partenariats', label: 'Partenariats', desc: 'Agricole, distribution, investissement' },
    ],
  },
  {
    label: 'Notre ferme',
    children: [
      { to: '/notre-ferme', label: 'Notre ferme', desc: 'Infrastructures, méthodes, bien-être animal' },
      { to: '/processus', label: 'Processus de production', desc: 'De l’alimentation au compost' },
    ],
  },
  { to: '/produits', label: 'Produits' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
] as const
