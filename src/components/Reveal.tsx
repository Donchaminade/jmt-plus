import type { CSSProperties, ElementType, ReactNode } from 'react'

/** Bloc qui apparaît au scroll (voir useRevealObserver dans Layout). */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
  id?: string
}) {
  return (
    <Tag className={`reveal ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  )
}
