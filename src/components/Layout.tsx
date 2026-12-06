import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppFab } from './WhatsAppFab'
import { getSeo, headHtml } from '../content/seo'

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  // Remonte en haut à chaque page + met à jour le <head>
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
    const seo = getSeo(pathname)
    document.title = seo.title
    const tmp = document.createElement('div')
    tmp.innerHTML = headHtml(seo)
    tmp.querySelectorAll('meta,link[rel="canonical"]').forEach((el) => {
      const key = el.getAttribute('name') ? `meta[name="${el.getAttribute('name')}"]` : el.getAttribute('property') ? `meta[property="${el.getAttribute('property')}"]` : 'link[rel="canonical"]'
      const cur = document.head.querySelector(key)
      if (cur) cur.replaceWith(el)
      else document.head.appendChild(el)
    })
  }, [pathname, hash])
  // Apparition au scroll
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-in)'))
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  useRouteEffects()
  return (
    <>
      <Header />
      <main id="contenu">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
