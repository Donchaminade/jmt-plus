import { Eye, Target, Check, User } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { CtaBand } from '../components/CtaBand'
import { about, company } from '../content/site'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="À propos" title={<>Une aventure humaine au service de <span className="text-brand">l’agroalimentaire</span></>} lead={`${company.name} : un élevage porcin moderne et durable, ancré au Bénin.`} image="ferme-porc-enclos" imageAlt="Porc dans une loge en béton de la ferme JMT PLUS" />

      {/* Histoire */}
      <section className="container-x grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Notre histoire</p>
          <h2 className="h-section mt-4">D’une petite exploitation à un acteur engagé</h2>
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
          <h2 className="h-section mt-4">Ce qui guide notre travail au quotidien</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70} className="border-t-2 border-brand pt-6">
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fondatrice */}
      <section className="bg-mint py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            {about.founder.photo ? (
              <img src={about.founder.photo} alt={about.founder.name} className="aspect-[4/5] w-full rounded-[28px] object-cover" />
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[28px] border border-mint-200 bg-white text-center">
                <img src="/brand/logo-mark.svg" alt="" width={120} height={70} className="w-28 opacity-90" />
                <User className="mt-8 size-6 text-muted" aria-hidden />
                <p className="mt-2 px-8 text-[14px] text-muted">Portrait de la fondatrice à venir</p>
              </div>
            )}
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={80}>
            <p className="eyebrow">La fondatrice</p>
            <h2 className="h-section mt-4">{about.founder.name}</h2>
            <p className="mt-2 text-[15px] font-semibold text-muted">{about.founder.role}, {company.name}</p>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/80">{about.founder.bio}</p>
            <ul className="mt-8 space-y-3">
              {['Élevage moderne et responsable', 'Valorisation du lisier en compost', 'Création d’emplois locaux'].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium"><Check className="size-4 text-brand" aria-hidden />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-20 sm:pt-28">
        <Reveal className="overflow-hidden rounded-[32px] bg-mint">
          <Img name="hygiene-enclos" alt="Employé équipé de gants et d’un masque lavant une loge au jet d’eau" className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" sizes="(min-width: 1200px) 1140px, 100vw" />
        </Reveal>
      </section>
      <CtaBand />
    </>
  )
}
