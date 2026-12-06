import { whatsappLink } from '../content/site'
import { WhatsAppIcon } from './icons'

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink('Bonjour JMT PLUS, je vous contacte depuis votre site web.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec JMT PLUS sur WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex size-[52px] items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_24px_-8px_rgba(1,90,39,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-brand-700 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  )
}
