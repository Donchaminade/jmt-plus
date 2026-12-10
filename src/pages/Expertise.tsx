import { Check } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { CtaBand } from '../components/CtaBand'
import { expertise } from '../content/site'

export default function Expertise() {
  return (
    <>
      <PageHeader eyebrow="Expertise" title={<>Des compétences techniques au service de <span className="text-brand">la filière</span></>} lead="Nutrition, conduite d’élevage et innovation : notre savoir-faire se construit sur le terrain, jour après jour." image="expertise-equipe" imageAlt="Deux techniciens de la ferme discutant dans l’allée centrale d’un bâtiment d’élevage" />
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.title} delay={i * 80} className="card flex flex-col overflow-hidden">
              <div className="bg-mint"><Img name={e.image} alt={e.title} className="aspect-[4/3] w-full object-cover" sizes="(min-width: 1024px) 380px, 100vw" /></div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <p className="text-[13px] font-semibold text-muted">0{i + 1}</p>
                <h2 className="mt-2 text-2xl font-bold">{e.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                  {e.points.map((p) => <li key={p} className="flex gap-2.5 text-[15px] font-medium"><Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-mint py-20 sm:py-24">
        <Reveal className="container-x max-w-3xl text-center">
          <p className="eyebrow">Accompagnement</p>
          <h2 className="h-section mt-4">Vous lancez ou développez un élevage ?</h2>
          <p className="lead mx-auto mt-5 max-w-2xl">Nous partageons volontiers notre expérience avec les éleveurs et les porteurs de projets : alimentation, hygiène, organisation et valorisation du lisier.</p>
        </Reveal>
      </section>
      <CtaBand title="Parlons de votre projet" text="Échangeons sur vos besoins en conseil, en animaux ou en compost." />
    </>
  )
}
