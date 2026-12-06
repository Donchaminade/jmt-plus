import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Img } from '../components/Img'
import { CtaBand } from '../components/CtaBand'
import { WhatsAppIcon } from '../components/icons'
import { products, whatsappLink, contact } from '../content/site'

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Produits"
        title={<>Porcs vivants, viande de porc et <span className="text-brand">compost écologique</span></>}
        lead="Trois produits issus d’une même filière responsable. Commandez directement sur WhatsApp : nous vous répondons avec les disponibilités et les prix."
      >
        {products.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium hover:border-ink/30">{p.name}</a>
        ))}
      </PageHeader>

      <div className="container-x space-y-6 py-16 sm:space-y-8 sm:py-24">
        {products.map((p, i) => (
          <Reveal as="section" key={p.id} id={p.id} className="card grid scroll-mt-28 overflow-hidden lg:grid-cols-2">
            <div className={`bg-mint ${i % 2 ? 'lg:order-2' : ''}`}>
              <Img name={p.image} alt={p.name} className="aspect-[4/3] h-full w-full object-cover" sizes="(min-width: 1024px) 580px, 100vw" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-12">
              <p className="text-[13px] font-semibold text-muted">0{i + 1} / 0{products.length}</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{p.name}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[15px] font-medium"><Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />{pt}</li>
                ))}
              </ul>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink(p.order)} target="_blank" rel="noopener noreferrer" className="btn-accent">
                  <WhatsAppIcon className="size-4" /> Commander sur WhatsApp
                </a>
                <a href={`tel:${contact.phones[0].tel}`} className="btn-ghost">Appeler</a>
              </div>
              <p className="mt-4 text-[13px] text-muted">Prix et disponibilités sur demande.</p>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="border-y border-line bg-paper py-16 sm:py-20">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {[
            ['1', 'Écrivez-nous', 'Choisissez un produit et envoyez votre demande sur WhatsApp ou via le formulaire.'],
            ['2', 'Recevez une offre', 'Nous confirmons les disponibilités, les quantités et le prix.'],
            ['3', 'Retrait ou livraison', 'Nous convenons ensemble du retrait à la ferme ou de la livraison.'],
          ].map(([n, t, d]) => (
            <Reveal key={n}>
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand text-[15px] font-bold text-white">{n}</span>
              <h3 className="mt-5 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-10">
          <Link to="/contact" className="link-arrow">Préférez le formulaire ? Contactez-nous</Link>
        </div>
      </section>
      <CtaBand title="Commande en gros ou régulière ?" text="Restaurants, revendeurs, coopératives : parlons de vos volumes." />
    </>
  )
}
