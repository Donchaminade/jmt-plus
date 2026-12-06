import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Img } from './Img'
import manifest from '../content/images.json'

export type Photo = { name: string; alt: string; caption?: string }
const M = manifest as Record<string, { w: number; h: number; widths: number[] }>

export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const close = useCallback(() => { setIndex(null); lastFocus.current?.focus() }, [])
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (index === null) return
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' }
  }, [index, close, go])

  const cur = index !== null ? photos[index] : null
  const big = cur ? `/images/${cur.name}-${M[cur.name].widths[M[cur.name].widths.length - 1]}.webp` : ''

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.name} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <button
              type="button"
              onClick={(e) => { lastFocus.current = e.currentTarget; setIndex(i) }}
              className="img-zoom group relative block h-full w-full overflow-hidden rounded-2xl bg-mint"
              aria-label={`Agrandir la photo : ${p.alt}`}
            >
              <Img name={p.name} alt={p.alt} className={`h-full w-full object-cover ${i === 0 ? 'aspect-square' : 'aspect-[4/5]'}`} sizes="(min-width: 768px) 33vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>
      <>
        {cur && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photo agrandie"
            className="anim-fade fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(8,12,10,0.94)] p-4 sm:p-10"
            onClick={close}
          >
            <figure
              key={cur.name}
              className="anim-zoom flex max-h-full max-w-5xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={big} alt={cur.alt} className="max-h-[78vh] w-auto rounded-xl object-contain" />
              <figcaption className="mt-4 text-center text-[14px] text-white/80">
                {cur.caption ?? cur.alt} <span className="text-white/50">· {index! + 1}/{photos.length}</span>
              </figcaption>
            </figure>
            <button ref={closeRef} type="button" onClick={close} aria-label="Fermer" className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="size-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Photo précédente" className="absolute left-3 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Photo suivante" className="absolute right-3 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6">
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </>
    </>
  )
}
