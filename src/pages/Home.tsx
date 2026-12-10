import { Link } from 'react-router'
import { ArrowRight, MapPin, Leaf, ShieldCheck, Sprout, HeartHandshake, Recycle } from 'lucide-react'
import { Img } from '../components/Img'
import { HeroCarousel } from '../components/HeroCarousel'
import { Reveal } from '../components/Reveal'
import { CtaBand } from '../components/CtaBand'
import { company, homeHighlights, products, processSteps } from '../content/site'
import { posts } from '../content/blog'
import { PostCard } from './Blog'

const highlightIcons = [ShieldCheck, Recycle, HeartHandshake]

// Visuels d’illustration générés (rendu photo) ; à remplacer par de vraies photos de la ferme si le client en fournit.
const heroSlides = [
  { name: 'hero-ferme-aube', alt: 'Bâtiment d’élevage porcin au lever du soleil, entouré de palmiers', position: '65% center' },
  { name: 'hero-porcelets', alt: 'Porcelets sur une litière de paille propre, la truie au repos derrière eux', position: '40% center' },
  { name: 'hero-eleveur', alt: 'Éleveur en gants verts et bottes versant l’aliment dans l’auge des porcs', position: '60% center' },
  { name: 'hero-compost', alt: 'Mains tenant du compost au-dessus d’un potager', position: 'center' },
  { name: 'hero-viande', alt: 'Morceaux de viande de porc fraîche présentés sur une planche en bois', position: '70% center' },
]

export default function Home() {
  // Le dernier mot du slogan est mis en valeur en vert.
  const words = company.slogan.split(' ')
  const last = words.pop()
  return (
    <>
      {/* Héros : carrousel d’images en arrière-plan, texte fixe */}
      <section className="relative">
        <HeroCarousel slides={heroSlides}>
          <div className="max-w-2xl text-white">
            <p className="anim-rise inline-flex items-center gap-2 text-[14px] font-medium text-white/85">
              <span className="size-1.5 rounded-full bg-eye" aria-hidden /> Élevage porcin · Ifangni, Bénin
            </p>
            <h1 className="h-display mt-5 text-white">
              {words.join(' ')} <span className="text-[#bfe5c9]">{last}</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/90 sm:text-xl">{company.intro}</p>
            <div className="anim-rise mt-9 flex gap-3">
              <Link to="/produits" className="btn-accent flex-1 px-4 sm:flex-none sm:px-6">Commander <ArrowRight className="size-4" aria-hidden /></Link>
              <Link to="/contact" className="btn-light flex-1 border-white/60 px-4 hover:bg-white hover:text-ink sm:flex-none sm:px-6">Nous contacter</Link>
            </div>
          </div>
        </HeroCarousel>
        <div className="border-y border-line">
          <ul className="container-x grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              [MapPin, 'Ifangni, Plateau', 'Notre ferme au Bénin'],
              [Leaf, 'Porcs · Viande · Compost', 'Trois produits, une filière'],
              [Sprout, 'Élevage responsable', 'Hygiène et bien-être animal'],
            ].map(([Icon, t, s], i) => {
              const I = Icon as typeof MapPin
              return (
                <li key={i} className="flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-mint text-brand"><I className="size-5" aria-hidden /></span>
                  <span><span className="block text-[15px] font-semibold">{t as string}</span><span className="block text-[14px] text-muted">{s as string}</span></span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Présentation */}
      <section className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-[28px] bg-mint">
            <Img name="hygiene-enclos" alt="Employé équipé de gants et d’un masque lavant une loge au jet d’eau" className="aspect-[4/3] w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <p className="eyebrow">Qui sommes-nous</p>
          <h2 className="h-section mt-4">{company.tagline}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">
            Acteur de la chaîne de valeur porcine, {company.name} garantit une viande de qualité tout en valorisant les ressources locales et en soutenant l’économie rurale.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            De la naissance des porcelets à la transformation du lisier en compost, chaque étape est conduite avec rigueur et respect de l’environnement.
          </p>
          <Link to="/a-propos" className="link-arrow mt-8">Découvrir notre histoire <ArrowRight className="size-4" aria-hidden /></Link>
        </Reveal>
      </section>

      {/* Produits */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Nos produits</p>
              <h2 className="h-section mt-4 max-w-xl">De la ferme à votre table, et jusqu’à vos champs</h2>
            </div>
            <Link to="/produits" className="link-arrow shrink-0">Voir tous les produits <ArrowRight className="size-4" aria-hidden /></Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <Link to={`/produits#${p.id}`} className="img-zoom group block h-full overflow-hidden rounded-[28px] border border-line bg-white">
                  <div className="overflow-hidden bg-mint">
                    <Img name={p.homeImage} alt={p.name} className="aspect-[4/3] w-full object-cover" sizes="(min-width: 768px) 380px, 100vw" />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold">{p.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                    <span className="link-arrow mt-5 text-[15px]">Commander <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Valeur ajoutée */}
      <section className="container-x py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Notre valeur ajoutée</p>
          <h2 className="h-section mt-4">Ce qui nous distingue</h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-3">
          {homeHighlights.map((h, i) => {
            const I = highlightIcons[i]
            return (
              <Reveal key={h.title} delay={i * 80} className="bg-white p-8 sm:p-10">
                <I className="size-7 text-brand" aria-hidden />
                <h3 className="mt-6 text-xl font-bold">{h.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{h.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Processus */}
      <section className="bg-forest py-20 text-white sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mint-200">Notre méthode</p>
            <h2 className="mt-4 text-3xl leading-tight font-bold !text-white sm:text-[2.6rem]">Un processus maîtrisé, étape par étape</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">Alimentation, santé, reproduction et valorisation du lisier : nous suivons chaque maillon de la production.</p>
            <Link to="/processus" className="btn mt-9 bg-white text-forest hover:bg-mint">Voir le processus <ArrowRight className="size-4" aria-hidden /></Link>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 80} className="rounded-3xl border border-white/12 p-7">
                <span className="text-[13px] font-semibold text-mint-200">Étape {String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold !text-white">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.points.join(' · ')}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Blog */}
      <section className="container-x py-20 sm:py-28">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Blog</p>
            <h2 className="h-section mt-4">Conseils et actualités</h2>
          </div>
          <Link to="/blog" className="link-arrow shrink-0">Tous les articles <ArrowRight className="size-4" aria-hidden /></Link>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 80}><PostCard post={p} showImage={false} /></Reveal>)}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
