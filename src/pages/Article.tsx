import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { posts } from '../content/blog'
import { Img } from '../components/Img'
import { Markdown } from '../lib/markdown'
import { CtaBand } from '../components/CtaBand'
import { PostCard, formatDate } from './Blog'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <>
      <article>
        <header className="container-x max-w-3xl pt-12 sm:pt-16">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-ink"><ArrowLeft className="size-4" aria-hidden /> Tous les articles</Link>
          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="mt-4 text-[2.1rem] leading-[1.12] font-bold sm:text-5xl">{post.title}</h1>
          <p className="lead mt-5">{post.excerpt}</p>
          <p className="mt-5 text-[14px] text-muted"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min de lecture · JMT PLUS SARL</p>
        </header>
        <div className="container-x mt-10 max-w-5xl">
          <div className="overflow-hidden rounded-[28px] bg-mint">
            <Img name={post.cover} alt="" priority className="aspect-[16/9] w-full object-cover" sizes="(min-width: 1024px) 1000px, 100vw" />
          </div>
        </div>
        <div className="container-x prose-jmt max-w-3xl py-12">
          <Markdown source={post.body} />
        </div>
      </article>
      {others.length > 0 && (
        <section className="border-t border-line bg-paper py-16 sm:py-20">
          <div className="container-x">
            <h2 className="text-2xl font-bold">À lire aussi</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">{others.map((p) => <PostCard key={p.slug} post={p} showImage={false} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
