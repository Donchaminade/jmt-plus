import { Check, Sprout, Truck, TrendingUp } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { ContactForm } from '../components/ContactForm'
import { partnerships } from '../content/site'

const icons = [Sprout, Truck, TrendingUp]

export default function Partners() {
  return (
    <>
      <PageHeader eyebrow="Partenariats" title={<>Construisons ensemble une filière <span className="text-brand">plus durable</span></>} lead="Agriculteurs, distributeurs, investisseurs : plusieurs façons de collaborer avec JMT PLUS SARL." image="partenariats-visite" imageAlt="Un acheteur en visite et le responsable de la ferme discutant le long des loges" />
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-3">
          {partnerships.map((p, i) => {
            const I = icons[i]
            return (
              <Reveal key={p.id} id={p.id} delay={i * 80} className="card flex flex-col p-8 sm:p-10">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-mint text-brand"><I className="size-5" aria-hidden /></span>
                <h2 className="mt-7 text-2xl font-bold">{p.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-7 space-y-2.5 border-t border-line pt-6">
                  {p.points.map((pt) => <li key={pt} className="flex gap-2.5 text-[15px] font-medium"><Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />{pt}</li>)}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </section>
      <section className="bg-paper py-20 sm:py-28" id="proposer">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Proposer un partenariat</p>
            <h2 className="h-section mt-4">Présentez-nous votre projet</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">Décrivez votre structure et le type de collaboration envisagé. Nous revenons vers vous pour en discuter.</p>
          </Reveal>
          <Reveal className="card p-6 sm:p-10 lg:col-span-8" delay={80}>
            <ContactForm subjects={['Partenariat agricole', 'Distribution', 'Investissement', 'Autre collaboration']} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
