import manifest from '../content/images.json'

type Entry = { w: number; h: number; widths: number[] }
const M = manifest as Record<string, Entry>

type Props = {
  name: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

/** Image responsive AVIF + WebP générée par scripts/images.py */
export function Img({ name, alt, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority }: Props) {
  const e = M[name]
  if (!e) return null
  const set = (ext: string) => e.widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ')
  const fallback = `/images/${name}-${e.widths[Math.min(1, e.widths.length - 1)]}.webp`
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={e.w}
        height={e.h}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className={className}
      />
    </picture>
  )
}
