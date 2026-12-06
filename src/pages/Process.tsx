import { Check } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { CtaBand } from '../components/CtaBand'
import { processSteps } from '../content/site'

export default function Process() {
  return (
    <>
      <PageHeader eyebrow="Processus de production" title={<>Comment nous obtenons <span className="text-brand">nos produits</span></>} lead="De l’alimentation des animaux à la transformation du lisier en compost, chaque étape est suivie avec soin." />
      <section className="container-x py-16 sm:py-24">
        <ol className="relative">
          {processSteps.map((s, i) => (
            <li key={s.id} id={s.id} className="relative grid scroll-mt-28 gap-8 pb-16 last:pb-0 sm:pl-20 lg:grid-cols-2 lg:gap-14">
              {/* Ligne de temps */}
              <span aria-hidden className="absolute top-0 left-[23px] hidden h-full w-px bg-line sm:block" />
              <span aria-hidden className="absolute top-0 left-0 hidden size-12 items-center justify-center rounded-full border border-line bg-white text-[15px] font-bold text-brand sm:inline-flex">{String(i + 1).padStart(2, '0')}</span>
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <div className="overflow-hidden rounded-[28px] bg-mint">
                  <Img name={s.image} alt={s.title} className="aspect-[4/3] w-full object-cover" sizes="(min-width: 1024px) 520px, 100vw" />
                </div>
              </Reveal>
              <Reveal delay={80} className="flex flex-col justify-center">
                <p className="text-[13px] font-semibold text-brand sm:hidden">Étape {String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-2 text-3xl font-bold sm:mt-0">{s.title}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => <li key={p} className="flex gap-3 text-[15px] font-medium"><Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />{p}</li>)}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </>
  )
}
