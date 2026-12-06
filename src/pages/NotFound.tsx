import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Cette page est introuvable</h1>
      <p className="lead mt-5 max-w-xl">Le lien est peut-être erroné ou la page a été déplacée.</p>
      <Link to="/" className="btn-brand mt-8">Retour à l’accueil</Link>
    </section>
  )
}
