import { useState } from 'react'
import { Link } from 'react-router'
import { Img } from '../components/Img'
import { Reveal } from '../components/Reveal'
import { PageHeader } from '../components/PageHeader'
import { categories, posts, type Post } from '../content/blog'

export const formatDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** `showImage={false}` : carte sans vignette (accueil, « À lire aussi ») pour qu’une image n’apparaisse qu’une fois sur le site. */
export function PostCard({ post, showImage = true, as: H = 'h3' }: { post: Post; showImage?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <article className="group h-full">
      {showImage ? (
        <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="img-zoom block overflow-hidden rounded-[24px] bg-mint">
          <Img name={post.image} alt="" className="aspect-[16/10] w-full object-cover" sizes="(min-width: 768px) 380px, 100vw" />
        </Link>
      ) : null}
      <p className={`${showImage ? 'mt-5' : 'border-t-2 border-brand pt-6'} text-[13px] font-semibold text-brand`}>{post.category}</p>
      <H className="mt-2 text-xl leading-snug font-bold">
        <Link to={`/blog/${post.slug}`} className="transition-colors hover:text-brand">{post.title}</Link>
      </H>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
      <p className="mt-4 text-[13px] text-muted"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min de lecture</p>
    </article>
  )
}

export default function Blog() {
  const [cat, setCat] = useState<string>('Tous')
  const list = cat === 'Tous' ? posts : posts.filter((p) => p.category === cat)
  return (
    <>
      <PageHeader eyebrow="Blog" title="Conseils, techniques et actualités" lead="Des articles pratiques pour les éleveurs et les agriculteurs, et les nouvelles de la filière porcine." />
      <section className="container-x py-14 sm:py-20">
        <div role="tablist" aria-label="Catégories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {['Tous', ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${cat === c ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink/30'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 80}><PostCard post={p} as="h2" /></Reveal>)}
        </div>
        {list.length === 0 && <p className="mt-10 text-muted">Aucun article dans cette catégorie pour le moment.</p>}
      </section>
    </>
  )
}
