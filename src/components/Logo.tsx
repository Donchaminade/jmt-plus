import { Link } from 'react-router'

/** Logo JMT PLUS : aigle vectorisé (sans fond) + nom. */
export function Logo({ variant = 'color', className = '' }: { variant?: 'color' | 'white'; className?: string }) {
  const src = variant === 'white' ? '/brand/logo-mark-white.svg' : '/brand/logo-mark.svg'
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="JMT PLUS SARL, retour à l’accueil">
      <img src={src} alt="" width={56} height={33} className="h-[30px] w-auto sm:h-[33px]" />
      <span className={`leading-none ${variant === 'white' ? 'text-white' : 'text-ink'}`}>
        <span className="block text-[17px] font-extrabold tracking-tight">JMT PLUS</span>
        <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] ${variant === 'white' ? 'text-white/70' : 'text-muted'}`}>SARL · Bénin</span>
      </span>
    </Link>
  )
}
