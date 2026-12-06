import { useState, type FormEvent } from 'react'
import { Check, Send } from 'lucide-react'
import { whatsappLink } from '../content/site'
import { WhatsAppIcon } from './icons'

/**
 * Formulaire de contact.
 * - Par défaut (aucun service configuré) : le message est envoyé via WhatsApp, pré-rempli.
 * - Si VITE_CONTACT_API=1 est défini au build, le formulaire appelle la fonction serverless /api/contact
 *   (voir api/contact.ts et docs/FORMULAIRE.md) qui envoie un e-mail via Resend.
 */
const USE_API = import.meta.env.VITE_CONTACT_API === '1'

export function ContactForm({ subjects, defaultSubject }: { subjects: string[]; defaultSubject?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const data = Object.fromEntries(['name', 'phone', 'email', 'subject', 'message', 'company'].map((k) => [k, String(f.get(k) ?? '').trim()]))
    const errs: Record<string, string> = {}
    if (data.name.length < 2) errs.name = 'Indiquez votre nom.'
    if (!data.phone && !data.email) errs.phone = 'Indiquez un téléphone ou un e-mail.'
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'E-mail invalide.'
    if (data.message.length < 10) errs.message = 'Votre message est trop court.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (data.company) return // pot de miel anti-spam

    const text = `Bonjour JMT PLUS,\n\n${data.message}\n\n— ${data.name}${data.phone ? `\nTél. : ${data.phone}` : ''}${data.email ? `\nE-mail : ${data.email}` : ''}\nObjet : ${data.subject}`
    if (USE_API) {
      setState('sending')
      try {
        const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        if (!r.ok) throw new Error()
        setState('sent')
        form.reset()
      } catch {
        setState('error')
      }
      return
    }
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    setState('sent')
  }

  const field = 'mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10'
  const label = 'text-[14px] font-semibold text-ink'
  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1.5 text-[13px] font-medium text-accent">{errors[k]}</p>

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="name" className={label}>Nom complet</label>
        <input id="name" name="name" autoComplete="name" className={field} placeholder="Votre nom" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="phone" className={label}>Téléphone / WhatsApp</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} placeholder="+229 …" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
        {err('phone')}
      </div>
      <div>
        <label htmlFor="email" className={label}>E-mail <span className="font-normal text-muted">(facultatif)</span></label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="vous@exemple.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
        {err('email')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="subject" className={label}>Objet</label>
        <select id="subject" name="subject" defaultValue={defaultSubject ?? subjects[0]} className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2355615a%22 stroke-width=%222%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Message</label>
        <textarea id="message" name="message" rows={5} className={`${field} resize-y`} placeholder="Décrivez votre besoin : produit, quantité, date, lieu de livraison…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
        {err('message')}
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted" aria-live="polite">
          {state === 'sent' && (USE_API ? <span className="inline-flex items-center gap-1.5 text-brand"><Check className="size-4" /> Message envoyé, merci !</span> : <span className="inline-flex items-center gap-1.5 text-brand"><Check className="size-4" /> WhatsApp s’est ouvert avec votre message.</span>)}
          {state === 'error' && <span className="text-accent">Envoi impossible pour le moment. Écrivez-nous sur WhatsApp.</span>}
          {state === 'idle' && (USE_API ? 'Nous vous répondons rapidement.' : 'Votre message s’ouvrira dans WhatsApp, prêt à envoyer.')}
        </p>
        <button type="submit" className="btn-brand shrink-0 whitespace-nowrap" disabled={state === 'sending'}>
          {USE_API ? <Send className="size-4" /> : <WhatsAppIcon className="size-4" />}
          {state === 'sending' ? 'Envoi…' : 'Envoyer le message'}
        </button>
      </div>
    </form>
  )
}
