import Header from './components/Header'
import Hero from './components/Hero'
import Configurations from './components/Configurations'
import Comparison from './components/Comparison'
import Bluetooth from './components/Bluetooth'
import Intercom from './components/Intercom'
import Engineering from './components/Engineering'
import Colors from './components/Colors'
import Applications from './components/Applications'
import About from './components/About'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <Hero />
      <Configurations />
      <Comparison />
      <Bluetooth />
      <Intercom />
      <Engineering />
      <Colors />
      <Applications />
      <About />
      <FAQ />
      <FinalCTA />
    </main>
    <Footer />
  </>
}
