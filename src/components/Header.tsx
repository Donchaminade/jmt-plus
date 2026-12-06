import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { nav, contact, whatsappLink } from '../content/site'
import { WhatsAppIcon } from './icons'

type Child = { to: string; label: string; desc: string }

function Dropdown({ label, items, active }: { label: string; items: readonly Child[]; active: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-brand ${active ? 'text-brand' : 'text-ink/80'}`}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <>
        {open && (
          <div
            className="absolute top-full left-1/2 z-50 w-[340px] -translate-x-1/2 pt-3"
          >
            <ul className="anim-pop rounded-2xl border border-line bg-white p-2 shadow-[0_12px_40px_-12px_rgba(16,23,19,0.18)]">
              {items.map((it) => (
                <li key={it.to}>
                  <NavLink
                    to={it.to}
                    className={({ isActive }) => `block rounded-xl px-4 py-3 transition-colors hover:bg-mint ${isActive ? 'bg-mint' : ''}`}
                  >
                    <span className="block text-[15px] font-semibold text-ink">{it.label}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{it.desc}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </>
    </div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isIn = (paths: readonly Child[]) => paths.some((c) => loc.pathname.startsWith(c.to))

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow ${scrolled ? 'shadow-[0_1px_0_0_var(--color-line)]' : ''}`}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Aller au contenu
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center lg:flex">
          {nav.map((item) =>
            'children' in item ? (
              <Dropdown key={item.label} label={item.label} items={item.children} active={isIn(item.children)} />
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-ink/80'}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/produits" className="btn-accent hidden !px-5 !py-2.5 sm:inline-flex">
            Commander
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <>
        {open && (
          <div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="anim-fade fixed inset-0 z-50 flex h-[100dvh] flex-col bg-white lg:hidden"
          >
            <div className="container-x flex h-[72px] shrink-0 items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} className="inline-flex size-11 items-center justify-center rounded-full border border-line" aria-label="Fermer le menu">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav
              aria-label="Navigation mobile"
              className="anim-rise container-x flex-1 overflow-y-auto pb-6"
            >
              {nav.map((item) =>
                'children' in item ? (
                  <div key={item.label} className="border-b border-line py-4">
                    <p className="eyebrow mb-2 !text-muted">{item.label}</p>
                    {item.children.map((c) => (
                      <NavLink key={c.to} to={c.to} className={({ isActive }) => `block py-2 text-[22px] font-semibold ${isActive ? 'text-brand' : 'text-ink'}`}>
                        {c.label}
                      </NavLink>
                    ))}
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `flex items-center justify-between border-b border-line py-4 text-[22px] font-semibold ${isActive ? 'text-brand' : 'text-ink'}`}
                  >
                    {item.label}
                    <ArrowUpRight className="size-5 text-muted" aria-hidden />
                  </NavLink>
                ),
              )}
            </nav>
            <div className="container-x grid shrink-0 grid-cols-2 gap-3 border-t border-line py-4">
              <Link to="/produits" className="btn-accent">Commander</Link>
              <a href={whatsappLink('Bonjour JMT PLUS, je vous contacte depuis votre site web.')} target="_blank" rel="noopener noreferrer" className="btn-brand">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              <p className="col-span-2 text-center text-[13px] text-muted">{contact.phones[0].label}</p>
            </div>
          </div>
        )}
      </>
    </header>
  )
}
