import { Quote } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { CtaBand } from '../components/CtaBand'
import { testimonials, testimonialsAreExamples } from '../content/site'

const groups = [
  { id: 'clients', title: 'Témoignages de clients' },
  { id: 'agriculteurs', title: 'Avis d’agriculteurs' },
  { id: 'partenaires', title: 'Partenaires satisfaits' },
] as const

export default function Testimonials() {
  return (
    <>
      <PageHeader eyebrow="Témoignages" title={<>Ils nous font <span className="text-brand">confiance</span></>} lead="Clients, agriculteurs et partenaires partagent leur expérience avec JMT PLUS SARL." />
      <div className="container-x py-16 sm:py-24">
        {testimonialsAreExamples && (
          <p className="mb-12 rounded-2xl border border-line bg-paper px-5 py-4 text-[14px] text-muted">
            Aperçu de mise en page : les avis ci-dessous sont des exemples qui seront remplacés par les témoignages réels de nos clients et partenaires.
          </p>
        )}
        <div className="space-y-20">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`}>
              <Reveal><h2 id={`${g.id}-t`} className="text-2xl font-bold sm:text-3xl">{g.title}</h2></Reveal>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {testimonials.filter((t) => t.group === g.id).map((t, i) => (
                  <Reveal as="figure" key={i} delay={i * 80} className="card flex flex-col justify-between p-8 sm:p-10">
                    <Quote className="size-6 text-brand" aria-hidden />
                    <blockquote className="mt-5 text-xl leading-relaxed font-medium text-ink">« {t.quote} »</blockquote>
                    <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-mint text-[15px] font-bold text-brand">{t.name.charAt(0)}</span>
                      <span><span className="block text-[15px] font-semibold">{t.name}</span><span className="block text-[13px] text-muted">{t.role}</span></span>
                    </figcaption>
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <CtaBand title="Vous aussi, travaillez avec nous" text="Rejoignez nos clients et partenaires." />
    </>
  )
}
