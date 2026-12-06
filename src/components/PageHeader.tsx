import type { ReactNode } from 'react'
import { Img } from './Img'

export function PageHeader({ eyebrow, title, lead, image, imageAlt, children }: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  image?: string
  imageAlt?: string
  children?: ReactNode
}) {
  return (
    <section className="border-b border-line bg-paper">
      <div className={`container-x grid items-center gap-10 py-14 sm:py-20 ${image ? 'lg:grid-cols-12 lg:gap-14' : ''}`}>
        <div className={image ? 'lg:col-span-6' : 'max-w-3xl'}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] bg-mint">
              <Img name={image} alt={imageAlt ?? ''} priority className="aspect-[4/3] w-full object-cover" sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
