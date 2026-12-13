import Autoridades from './components/Autoridades'
import Categorias from './components/Categorias'
import Contacto from './components/Contacto'
import FloatingSocioButton from './components/FloatingSocioButton'
import Footer from './components/Footer'
import Hero from './components/Hero'
import IndumentariaBanner from './components/IndumentariaBanner'
import Institucional from './components/Institucional'
import Navbar from './components/Navbar'
import Sponsors from './components/Sponsors'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Institucional />
        <Autoridades />
        <Categorias />
        <IndumentariaBanner />
        <Sponsors />
        <Contacto />
      </main>
      <Footer />
      <FloatingSocioButton />
    </>
  )
}
