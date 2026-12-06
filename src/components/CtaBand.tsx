import { Link } from 'react-router'
import { whatsappLink } from '../content/site'
import { WhatsAppIcon } from './icons'
import { Reveal } from './Reveal'

export function CtaBand({
  title = 'Une commande, un projet, une question ?',
  text = 'Notre équipe vous répond rapidement par téléphone ou sur WhatsApp.',
}: { title?: string; text?: string }) {
  return (
    <section className="container-x py-20 sm:py-24">
      <Reveal className="rounded-[32px] bg-forest px-7 py-14 text-center sm:px-14 sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-bold !text-white sm:text-[2.5rem]">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">{text}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappLink('Bonjour JMT PLUS, je souhaite passer une commande.')} target="_blank" rel="noopener noreferrer" className="btn-accent">
            <WhatsAppIcon className="size-4" /> Commander sur WhatsApp
          </a>
          <Link to="/contact" className="btn-light">Nous contacter</Link>
        </div>
      </Reveal>
    </section>
  )
}
