import { Phone, MapPin, Mail, Clock } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { ContactForm } from '../components/ContactForm'
import { WhatsAppIcon, FacebookIcon } from '../components/icons'
import { contact, whatsappLink } from '../content/site'

export default function Contact() {
  const { lat, lng } = contact.geo
  const bbox = [lng - 0.05, lat - 0.03, lng + 0.05, lat + 0.03].map((n) => n.toFixed(4)).join('%2C')
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=13/${lat}/${lng}`
  const cards = [
    { icon: Phone, title: 'Téléphone', body: contact.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-brand">{p.label}</a>) },
    { icon: WhatsAppIcon, title: 'WhatsApp', body: <a href={whatsappLink('Bonjour JMT PLUS, je vous contacte depuis votre site web.')} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{contact.whatsapp.label}</a> },
    { icon: Mail, title: 'E-mail', body: contact.email ? <a href={`mailto:${contact.email}`} className="break-all hover:text-brand">{contact.email}</a> : <a href="#formulaire" className="hover:text-brand">Écrivez-nous via le formulaire</a> },
    { icon: MapPin, title: 'Localisation', body: <span>{contact.address.line}<br />{contact.address.country}</span> },
  ]
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Parlons de votre <span className="text-brand">besoin</span></>} lead="Une commande, une question ou un projet de partenariat ? Appelez-nous, écrivez-nous sur WhatsApp ou remplissez le formulaire." />
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 60} className="card p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-mint text-brand"><c.icon className="size-5" aria-hidden /></span>
              <h2 className="mt-5 text-[15px] font-semibold text-muted">{c.title}</h2>
              <div className="mt-1.5 text-[17px] leading-relaxed font-semibold text-ink">{c.body}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x grid gap-8 pb-20 sm:pb-28 lg:grid-cols-12" id="formulaire">
        <Reveal className="card p-6 sm:p-10 lg:col-span-7">
          <h2 className="text-2xl font-bold sm:text-3xl">Formulaire de contact</h2>
          <p className="mt-2 mb-8 text-[15px] text-muted">Tous les champs sont utiles pour bien vous répondre.</p>
          <ContactForm subjects={['Commande de porcs vivants', 'Commande de viande de porc', 'Commande de compost', 'Partenariat', 'Autre demande']} />
        </Reveal>
        <Reveal className="flex flex-col gap-4 lg:col-span-5" delay={80}>
          <div className="overflow-hidden rounded-3xl border border-line bg-mint">
            <iframe title="Carte : Ifangni, Département du Plateau, Bénin" src={mapSrc} loading="lazy" className="block aspect-[4/3] w-full lg:aspect-auto lg:h-[420px]" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link-arrow text-[15px]">Ouvrir la carte en grand</a>
          <div className="card mt-2 space-y-4 p-7">
            <div>
              <p className="flex items-center gap-3 text-[15px] font-semibold"><Clock className="size-4 text-brand" aria-hidden /> Horaires d’ouverture</p>
              <dl className="mt-3 space-y-1.5 pl-7 text-[15px]">
                {contact.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4">
                    <dt className="text-muted">{h.label}</dt>
                    <dd className={`font-medium tabular-nums ${h.opens ? 'text-ink' : 'text-muted'}`}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {contact.email && <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-[15px] hover:text-brand"><Mail className="size-4 text-brand" aria-hidden /> {contact.email}</a>}
            <a href={`tel:${contact.phones[0].tel}`} className="flex items-center gap-3 text-[15px] hover:text-brand"><Phone className="size-4 text-brand" aria-hidden /> Appeler le {contact.phones[0].label}</a>
            {contact.socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[15px] hover:text-brand"><FacebookIcon className="size-4 text-brand" /> Suivez-nous sur {s.name}</a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
