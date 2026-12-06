import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import manifest from '../content/images.json'

type Slide = { name: string; alt: string; position?: string }
type Entry = { w: number; h: number; widths: number[] }
const M = manifest as Record<string, Entry>

const INTERVAL = 6000 // durée d’affichage de chaque image (ms)
// L’image couvre toute la largeur, ou toute la hauteur sur écran étroit (16:9 ⇒ ~178 vh de large).
const SIZES = '(min-aspect-ratio: 16/9) 100vw, 178vh'

function Picture({ slide, first }: { slide: Slide; first: boolean }) {
  const e = M[slide.name]
  if (!e) return null
  const set = (ext: string) => e.widths.map((w) => `/images/${slide.name}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={SIZES} />
      <source type="image/webp" srcSet={set('webp')} sizes={SIZES} />
      <img
        src={`/images/${slide.name}-${e.widths[1] ?? e.widths[0]}.webp`}
        alt={slide.alt}
        width={e.w}
        height={e.h}
        loading={first ? 'eager' : 'lazy'}
        decoding={first ? 'sync' : 'async'}
        {...(first ? { fetchPriority: 'high' as const } : {})}
        className="h-full w-full object-cover"
        style={{ objectPosition: slide.position ?? 'center' }}
      />
    </picture>
  )
}

/**
 * Héros plein écran avec images d’arrière-plan en fondu enchaîné.
 * - 6 s par image, transition 1,2 s, léger zoom (zoom désactivé si « réduire les animations », défilement conservé).
 * - Pause au survol à la souris, au focus clavier et via le bouton pause (WCAG 2.2.2) ; jamais bloqué par un toucher.
 * - Seule la première image est rendue au prérendu ; chaque image suivante est préchargée pendant l’affichage de la courante.
 */
export function HeroCarousel({ slides, children }: { slides: Slide[]; children: ReactNode }) {
  const [index, setIndex] = useState(0)
  // Nombre de diapositives montées : la première au prérendu, les autres au fil du défilement.
  const [mountedCount, setMountedCount] = useState(1)
  const [hover, setHover] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const root = useRef<HTMLElement>(null)

  // Précharge l’image suivante pendant l’affichage de la courante (la première tout de suite après l’hydratation).
  useEffect(() => {
    const t = window.setTimeout(() => setMountedCount((c) => Math.max(c, Math.min(slides.length, index + 2))), index === 0 ? 1200 : 0)
    return () => clearTimeout(t)
  }, [index, slides.length])

  // Onglet masqué : on suspend, puis on reprend dès qu’il redevient visible.
  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Défilement automatique : avance quoi qu’il arrive (l’image suivante est montée si besoin).
  // « Réduire les animations » garde le défilement, en fondu simple sans zoom (voir CSS).
  const paused = hover || focusPaused || userPaused || hidden
  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => {
      setIndex((i) => {
        const n = (i + 1) % slides.length
        setMountedCount((c) => Math.max(c, Math.min(slides.length, n + 1)))
        return n
      })
    }, INTERVAL)
    return () => clearTimeout(id)
  }, [paused, index, slides.length])

  const go = useCallback((i: number) => {
    setMountedCount((c) => Math.max(c, i + 1))
    setIndex(i)
  }, [])

  // Pause au survol uniquement avec une vraie souris (jamais après un toucher sur mobile).
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const mounted = mountedCount
  return (
    <section
      ref={root}
      className="hero-carousel relative isolate flex min-h-[600px] items-end overflow-hidden bg-forest-900 sm:min-h-[640px] lg:h-[calc(100svh-72px)] lg:max-h-[860px] lg:items-center"
      aria-roledescription="carrousel"
      aria-label="Images de la ferme JMT PLUS"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse' && canHover()) setHover(true) }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => {
        // Pause seulement pour une navigation au clavier (focus visible), pas après un tap.
        let kb = false
        try { kb = (e.target as HTMLElement).matches(':focus-visible') } catch { kb = false }
        setFocusPaused(kb)
      }}
      onBlur={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) setFocusPaused(false) }}
    >
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) =>
          i < mounted ? (
            <div
              key={s.name}
              className={`hero-slide absolute inset-0 ${i === index ? 'is-active' : ''}`}
              aria-hidden={i !== index}
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${slides.length}`}
            >
              <div className="hero-zoom h-full w-full"><Picture slide={s} first={i === 0} /></div>
            </div>
          ) : null,
        )}
        {/* Voile uni + léger assombrissement pour la lisibilité du texte blanc */}
        <div className="absolute inset-0 bg-forest-900/50" aria-hidden />
        <div className="hero-shade absolute inset-0" aria-hidden />
      </div>

      <div className="container-x w-full pt-28 pb-24 sm:pb-28 lg:py-24">{children}</div>

      <div className="container-x absolute inset-x-0 bottom-7 flex items-center gap-4 sm:bottom-9">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label={userPaused ? 'Reprendre le défilement des images' : 'Mettre en pause le défilement des images'}
        >
          {userPaused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
        </button>
        <div className="flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Afficher l’image ${i + 1} sur ${slides.length}`}
              aria-current={i === index ? 'true' : undefined}
              className="group flex h-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className={`block h-[3px] rounded-full transition-all duration-500 ${i === index ? 'w-9 bg-white' : 'w-5 bg-white/45 group-hover:bg-white/75'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
