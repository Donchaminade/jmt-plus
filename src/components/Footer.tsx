import { Link } from 'react-router'
import { Phone, MapPin, Mail, Clock } from 'lucide-react'
import { Logo } from './Logo'
import { company, contact, whatsappLink } from '../content/site'
import { FacebookIcon, WhatsAppIcon } from './icons'

const cols = [
  { title: 'L’entreprise', links: [['/a-propos', 'À propos'], ['/expertise', 'Expertise'], ['/temoignages', 'Témoignages'], ['/partenariats', 'Partenariats']] },
  { title: 'Ferme & produits', links: [['/notre-ferme', 'Notre ferme'], ['/processus', 'Processus de production'], ['/produits', 'Produits'], ['/blog', 'Blog']] },
] as const

export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo variant="white" />
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/75">{company.slogan}</p>
          <div className="mt-6 flex gap-3">
            {contact.socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${company.name} sur ${s.name}`} className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
                <FacebookIcon className="size-4" />
              </a>
            ))}
            <a href={whatsappLink('Bonjour JMT PLUS, je vous contacte depuis votre site web.')} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp" className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
              <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className={c.title === 'L’entreprise' ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <p className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.14em] text-white/55">{c.title}</p>
            <ul className="mt-5 space-y-3">
              {c.links.map(([to, label]) => (
                <li key={to}><Link to={to} className="text-[15px] text-white/85 transition-colors hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="sm:col-span-2 lg:col-span-3">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/55">Contact</p>
          <ul className="mt-5 space-y-4 text-[15px] text-white/85">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden /><span>{contact.address.line}<br />{contact.address.country}</span></li>
            {contact.phones.map((p) => (
              <li key={p.tel} className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden /><a href={`tel:${p.tel}`} className="hover:text-white">{p.label}</a></li>
            ))}
            {contact.email && (
              <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden /><a href={`mailto:${contact.email}`} className="break-all hover:text-white">{contact.email}</a></li>
            )}
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden /><span>{contact.hours.filter((h) => h.opens).map((h) => <span key={h.label} className="block">{h.label}{'\u00a0'}: {h.time}</span>)}</span></li>
          </ul>
          <Link to="/contact" className="btn mt-7 bg-white !py-3 text-forest hover:bg-mint">Nous écrire</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. Tous droits réservés.</p>
          <p>Élevage porcin · Ifangni, Bénin</p>
        </div>
      </div>
    </footer>
  )
}
