import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Farm from './pages/Farm'
import Products from './pages/Products'
import Process from './pages/Process'
import Expertise from './pages/Expertise'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Partners from './pages/Partners'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="notre-ferme" element={<Farm />} />
        <Route path="produits" element={<Products />} />
        <Route path="processus" element={<Process />} />
        <Route path="expertise" element={<Expertise />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Article />} />
        <Route path="partenariats" element={<Partners />} />
        <Route path="temoignages" element={<Testimonials />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
