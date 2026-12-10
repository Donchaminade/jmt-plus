import { Check, Warehouse, Fence, Baby, Recycle } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { Gallery, type Photo } from '../components/Gallery'
import { CtaBand } from '../components/CtaBand'
import { farm } from '../content/site'

const infraIcons = [Warehouse, Fence, Baby, Recycle]

// Photos réelles de la ferme (fournies par le client, retouchées).
const photos: Photo[] = [
  { name: 'ferme-truie-porcelets', alt: 'Truie et ses porcelets dans la maternité de la ferme' },
  { name: 'ferme-enclos', alt: 'Loges en béton lavées, prêtes à accueillir les animaux' },
  { name: 'ferme-soigneur', alt: 'Soigneur équipé surveillant un porc dans sa loge' },
  { name: 'ferme-nettoyage', alt: 'Nettoyage d’une loge au jet d’eau' },
  { name: 'ferme-porc-enclos', alt: 'Porc dans une loge de croissance' },
  { name: 'ferme-soigneur-2', alt: 'Soigneur en tenue de travail aux côtés d’un porc' },
]

export default function Farm() {
  return (
    <>
      <PageHeader eyebrow="Notre ferme" title={<>Une exploitation pensée pour <span className="text-brand">des animaux en bonne santé</span></>} lead={`Notre ferme est située à ${farm.location}. Bâtiments aérés, loges en béton et équipe formée : tout est organisé pour l’hygiène et le bien-être animal.`} image="hero-ferme" imageAlt="Bâtiment d’élevage ouvert avec loges en béton et porcs" />

      <section className="container-x py-20 sm:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Infrastructures</p>
          <h2 className="h-section mt-4">Des installations simples, propres et fonctionnelles</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {farm.infrastructures.map((it, i) => {
            const I = infraIcons[i]
            return (
              <Reveal key={it.title} delay={(i % 2) * 80} className="card flex gap-5 p-7 sm:p-8">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-mint text-brand"><I className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-bold">{it.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Méthodes d’élevage</p>
            <h2 className="h-section mt-4">Une conduite d’élevage rigoureuse</h2>
            <dl className="mt-10 space-y-7">
              {farm.methods.map((m) => (
                <div key={m.title} className="border-l-2 border-brand pl-5">
                  <dt className="text-lg font-bold">{m.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-muted">{m.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={80}>
            <div className="overflow-hidden rounded-[28px] bg-mint">
              <Img name="ferme-pediluve" alt="Employé en combinaison blanche passant ses bottes dans un pédiluve avant d’entrer dans le bâtiment d’élevage" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20 sm:py-28" id="photos">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Photos de la ferme</p>
            <h2 className="h-section mt-4">La ferme en images</h2>
          </div>
          <p className="max-w-sm text-[15px] text-muted">Photos prises sur notre exploitation d’Ifangni. Touchez une photo pour l’agrandir.</p>
        </Reveal>
        <div className="mt-10"><Gallery photos={photos} /></div>
      </section>

      <section className="bg-forest py-20 text-white sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="overflow-hidden rounded-[28px]">
              <Img name="ferme-abreuvoir" alt="Porc buvant à une tétine d’abreuvoir dans une loge propre" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-mint-200">Bien-être animal</p>
            <h2 className="mt-4 text-3xl leading-tight font-bold !text-white sm:text-[2.6rem]">Des animaux bien traités font de bons produits</h2>
            <ul className="mt-9 space-y-4">
              {farm.welfare.map((w) => (
                <li key={w} className="flex gap-3 text-[17px] text-white/85"><Check className="mt-1 size-5 shrink-0 text-mint-200" aria-hidden />{w}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Une question sur notre ferme ?" text="Contactez-nous pour en savoir plus sur nos méthodes et nos produits." />
    </>
  )
}
