/**
 * ARTICLES DU BLOG
 * Pour publier un article : ajoutez un objet dans `posts` (le plus récent en premier).
 * Le champ `body` accepte un Markdown simple : ## titre, ### sous-titre, paragraphes,
 * listes « - », listes numérotées « 1. », **gras** et *italique*.
 * Images disponibles : voir src/content/images.json (chaque image générée ne doit servir qu’une seule fois : lancer `npm run check:images`).
 */

export const categories = ['Conseils pour éleveurs', 'Techniques agricoles', 'Actualités du secteur'] as const
export type Category = (typeof categories)[number]

export type Post = {
  slug: string
  title: string
  excerpt: string
  category: Category
  date: string // AAAA-MM-JJ
  /** vignette de la liste du blog */
  image: string
  /** visuel de tête de l’article (distinct de la vignette : chaque image générée n’apparaît qu’une fois) */
  cover: string
  readingMinutes: number
  body: string
}

export const posts: Post[] = [
  {
    slug: 'biosecurite-elevage-porcin-gestes-essentiels',
    title: 'Biosécurité : les gestes essentiels pour protéger votre élevage porcin',
    excerpt: 'Quelques règles simples, appliquées chaque jour, suffisent à réduire fortement les risques de maladies dans un élevage de porcs.',
    category: 'Conseils pour éleveurs',
    date: '2026-12-01',
    image: 'blog-biosecurite-entree',
    cover: 'article-biosecurite-lavage',
    readingMinutes: 4,
    body: `
La biosécurité regroupe toutes les mesures qui empêchent les maladies d’entrer dans un élevage, puis de s’y propager. Elle coûte peu et protège l’essentiel : la santé des animaux et le revenu de l’éleveur.

## 1. Contrôler les entrées

Limitez l’accès à la ferme aux seules personnes utiles. Les visiteurs se lavent les mains, changent de bottes ou passent dans un pédiluve propre avant d’approcher les loges. Les véhicules restent à l’extérieur de la zone d’élevage.

## 2. Mettre les nouveaux animaux en quarantaine

Tout animal acheté est placé à l’écart pendant plusieurs semaines avant de rejoindre le troupeau. Observez son appétit, sa respiration et sa peau. Achetez de préférence auprès d’élevages connus et suivis.

## 3. Nettoyer et désinfecter régulièrement

- Retirez le lisier et lavez les loges à l’eau.
- Laissez sécher avant de remettre des animaux.
- Entre deux bandes, pratiquez un vide sanitaire après désinfection.

## 4. Soigner l’alimentation et l’eau

Stockez les aliments à l’abri de l’humidité, des rongeurs et des oiseaux. Une eau propre, disponible en permanence, est indispensable. Évitez de donner des restes de cuisine contenant de la viande : ils peuvent transmettre des maladies graves.

## 5. Observer chaque jour

Un animal qui ne mange plus, s’isole ou a de la fièvre doit être séparé du groupe et examiné. En cas de mortalité anormale, contactez rapidement un vétérinaire ou les services d’élevage.

## 6. Tenir un registre

Notez les entrées et sorties d’animaux, les traitements, les vaccinations et les incidents. Ces informations aident à réagir vite et à améliorer vos pratiques.

**En résumé :** la biosécurité est une habitude quotidienne. Chez JMT PLUS, elle fait partie de notre routine, du portail jusqu’à la maternité.
`,
  },
  {
    slug: 'transformer-lisier-porc-en-compost',
    title: 'Du lisier au compost : les étapes d’un compostage réussi',
    excerpt: 'Le lisier de porc peut devenir un excellent amendement organique. Voici les grandes étapes pour le composter correctement.',
    category: 'Techniques agricoles',
    date: '2026-11-20',
    image: 'blog-compost-andains',
    cover: 'article-compost-potager',
    readingMinutes: 5,
    body: `
Le lisier de porc est riche en éléments nutritifs. Épandu brut, il peut brûler les cultures, dégager des odeurs et polluer l’eau. Composté, il devient un amendement stable, plus facile à transporter et à utiliser.

## Pourquoi composter ?

- Réduire les odeurs et les nuisances autour de la ferme.
- Obtenir un produit stable qui améliore la structure du sol.
- Valoriser un déchet en ressource pour les agriculteurs.

## Les étapes

1. **Collecter** le lisier et les fumiers dans une zone couverte, à l’abri de la pluie.
2. **Mélanger** avec des matières sèches riches en carbone : paille, sciure, feuilles, résidus de récolte. Le mélange doit être humide sans dégoutter.
3. **Monter en tas** ou en andains d’une hauteur raisonnable pour garder la chaleur.
4. **Surveiller la température** : un compost actif chauffe nettement au cœur du tas pendant les premières semaines, ce qui aide à réduire les germes et les graines d’adventices.
5. **Retourner** régulièrement le tas pour l’aérer et homogénéiser la décomposition.
6. **Laisser mûrir** jusqu’à obtenir un produit sombre, friable, à l’odeur de sous-bois.

## Bien utiliser le compost

Incorporez le compost au sol avant la plantation ou en surface autour des cultures. Il convient au maraîchage, aux cultures vivrières, aux pépinières et aux jardins. Demandez conseil pour adapter les doses à votre sol et à vos cultures.

**Chez JMT PLUS**, le compostage du lisier fait partie de notre modèle d’agriculture circulaire : rien ne se perd, tout se transforme.
`,
  },
  {
    slug: 'peste-porcine-africaine-ce-qu-il-faut-savoir',
    title: 'Peste porcine africaine : ce que tout éleveur doit savoir',
    excerpt: 'Maladie virale sans traitement ni vaccin largement disponible, la PPA se combat d’abord par la prévention. Les points clés à connaître.',
    category: 'Actualités du secteur',
    date: '2026-11-05',
    image: 'blog-ppa-barriere',
    cover: 'article-ppa-desinfection',
    readingMinutes: 4,
    body: `
La peste porcine africaine (PPA) est une maladie virale qui touche uniquement les porcs. Elle ne se transmet pas à l’homme, mais elle peut décimer un élevage et désorganiser toute une filière. Elle est présente dans plusieurs pays d’Afrique de l’Ouest.

## Comment se transmet-elle ?

- Par contact entre porcs malades et porcs sains.
- Par les personnes, les véhicules, les bottes et le matériel contaminés.
- Par des produits de porc contaminés, notamment les restes de repas donnés aux animaux.

## Les signes d’alerte

Fièvre, perte d’appétit, abattement, rougeurs ou taches sur la peau, difficultés respiratoires et mortalités soudaines. Ces signes ne suffisent pas à poser un diagnostic : seul un examen vétérinaire et des analyses le permettent.

## Que faire en cas de suspicion ?

1. Isoler immédiatement les animaux malades.
2. Ne vendre ni déplacer aucun animal.
3. Prévenir sans attendre un vétérinaire ou les services officiels de l’élevage.

## La prévention, meilleure protection

Contrôle des visites, quarantaine des nouveaux animaux, nettoyage régulier et interdiction des eaux grasses : ce sont les gestes les plus efficaces. Ils protègent votre élevage et ceux de vos voisins.

*Cet article est informatif et ne remplace pas l’avis d’un vétérinaire. Suivez les consignes des autorités sanitaires de votre pays.*
`,
  },
]
