import Nav from './components/Nav'
import Hero from './components/Hero'
import Logos from './components/Logos'
import Pillars from './components/Pillars'
import Connectors from './components/Connectors'
import UseCases from './components/UseCases'
import HowItWorks from './components/HowItWorks'
import Comparison from './components/Comparison'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', overflowX: 'hidden' }}>
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Connectors />
        <Pillars />
        <UseCases />
        <HowItWorks />
        <Comparison />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
