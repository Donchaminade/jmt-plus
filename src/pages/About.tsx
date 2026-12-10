import { Eye, Target, BadgeCheck, Lightbulb, Leaf, Flag, Handshake, Users } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { CtaBand } from '../components/CtaBand'
import { about, company } from '../content/site'

const valueIcons: Record<string, typeof BadgeCheck> = {
  quality: BadgeCheck,
  innovation: Lightbulb,
  environment: Leaf,
  commitment: Flag,
  integrity: Handshake,
  social: Users,
}
const founderAlt = 'Joseph Mahoutondji TOKIN, fondateur et dirigeant de JMT PLUS SARL'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="À propos" title={<>Une aventure humaine au service de <span className="text-brand">l’agroalimentaire</span></>} lead={`${company.name} : un élevage porcin moderne et durable, ancré au Bénin.`} image="ferme-porc-enclos" imageAlt="Porc dans une loge en béton de la ferme JMT PLUS" />

      {/* Histoire */}
      <section className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Notre histoire</p>
          <h2 className="h-section mt-4">Une entreprise béninoise née en 2025</h2>
        </Reveal>
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted lg:col-span-7 lg:col-start-6" delay={80}>
          {about.story.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
      </section>

      {/* Vision & mission */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, title: 'Vision', text: about.vision },
            { icon: Target, title: 'Mission', text: about.mission },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 80} className="card p-8 sm:p-12">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-mint text-brand"><b.icon className="size-5" aria-hidden /></span>
              <h2 className="mt-7 text-2xl font-bold">{b.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Valeurs */}
      <section className="container-x py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Nos valeurs</p>
          <h2 className="h-section mt-4">Six valeurs fondamentales</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">{about.valuesIntro}</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {about.values.map((v, i) => {
            const Icon = valueIcons[v.icon] ?? BadgeCheck
            return (
              <Reveal key={v.title} as="li" delay={(i % 3) * 70} className="card flex h-full flex-col p-7 sm:p-8">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-mint text-brand"><Icon className="size-5" aria-hidden /></span>
                <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </section>

      {/* Fondateur */}
      <section className="bg-mint py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {about.founder.photo ? (
              <div className="overflow-hidden rounded-[28px] bg-white">
                <Img name={about.founder.photo} alt={founderAlt} className="aspect-[4/5] w-full object-cover object-top" sizes="(min-width: 1024px) 460px, 90vw" />
              </div>
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[28px] border border-mint-200 bg-white text-center" role="img" aria-label={`Monogramme de ${about.founder.name}`}>
                <span className="inline-flex size-36 items-center justify-center rounded-full bg-forest text-[44px] font-bold tracking-[0.04em] text-white sm:size-40" aria-hidden>{about.founder.initials}</span>
                <img src="/brand/logo-mark.svg" alt="" width={120} height={70} className="mt-10 w-20 opacity-90" />
              </div>
            )}
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={80}>
            <p className="eyebrow">Le fondateur</p>
            <h2 className="h-section mt-4">{about.founder.name}</h2>
            <p className="mt-2 text-[15px] font-semibold text-muted">{about.founder.role}, {company.name}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/80">{about.founder.bio}</p>
            <dl className="mt-8 grid gap-4 border-t border-mint-200 pt-6 sm:grid-cols-3">
              {[
                ['Fondation', '9 avril 2025'],
                ['Fonction', about.founder.role],
                ['Siège', 'Ifangni, Bénin'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{k}</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-20 sm:pt-28">
        <Reveal className="overflow-hidden rounded-[32px] bg-mint">
          <Img name="a-propos-panorama" alt="Vue aérienne des bâtiments d’élevage de la ferme JMT PLUS, entourés de palmiers et de verdure" className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" sizes="(min-width: 1200px) 1140px, 100vw" />
        </Reveal>
      </section>
      <CtaBand />
    </>
  )
}
