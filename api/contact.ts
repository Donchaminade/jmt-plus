/**
 * Fonction serverless Vercel : envoi du formulaire de contact par e-mail (Resend).
 * Inactive tant que les variables d’environnement ne sont pas définies (voir docs/FORMULAIRE.md) :
 *   RESEND_API_KEY      clé API Resend (https://resend.com)
 *   CONTACT_TO_EMAIL    adresse qui reçoit les messages
 *   CONTACT_FROM_EMAIL  expéditeur vérifié chez Resend (ex. « Site JMT PLUS <site@domaine.bj> »)
 * Puis activer côté site : VITE_CONTACT_API=1 et redéployer.
 */
type Body = { name?: string; phone?: string; email?: string; subject?: string; message?: string; company?: string }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export async function POST(req: Request): Promise<Response> {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return Response.json({ error: 'Service non configuré' }, { status: 501 })

  let b: Body
  try { b = (await req.json()) as Body } catch { return Response.json({ error: 'Requête invalide' }, { status: 400 }) }
  if (b.company) return Response.json({ ok: true }) // pot de miel
  const name = (b.name ?? '').trim().slice(0, 120)
  const message = (b.message ?? '').trim().slice(0, 5000)
  const email = (b.email ?? '').trim().slice(0, 200)
  const phone = (b.phone ?? '').trim().slice(0, 40)
  const subject = (b.subject ?? 'Contact').trim().slice(0, 120)
  if (name.length < 2 || message.length < 10 || (!email && !phone)) return Response.json({ error: 'Champs manquants' }, { status: 422 })
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: 'E-mail invalide' }, { status: 422 })

  const html = `<p><strong>Nom :</strong> ${esc(name)}</p><p><strong>Téléphone :</strong> ${esc(phone || '—')}</p><p><strong>E-mail :</strong> ${esc(email || '—')}</p><p><strong>Objet :</strong> ${esc(subject)}</p><hr><p>${esc(message).replace(/\n/g, '<br>')}</p>`
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: CONTACT_FROM_EMAIL, to: [CONTACT_TO_EMAIL], subject: `[Site JMT PLUS] ${subject} — ${name}`, html, ...(email ? { reply_to: email } : {}) }),
  })
  if (!r.ok) return Response.json({ error: 'Envoi impossible' }, { status: 502 })
  return Response.json({ ok: true })
}
