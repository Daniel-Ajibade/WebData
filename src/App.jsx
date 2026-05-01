import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import ProblemSection from './Components/ProblemSection/ProblemSection'
import SolutionSection from './Components/SolutionSection/SolutionSection'
import BeforeAfter from './Components/BeforeAfter/BeforeAfter'
import Services from './Components/Services/Services'
import Results from './Components/Results/Results'
import Process from './Components/Process/Process'
import Packages from './Components/Packages/Packages'
import Trust from './Components/Trust/Trust'
import FAQ from './Components/FAQ/FAQ'
import FinalCTA from './Components/FinalCTA/FinalCTA'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import FloatingWhatsApp from './Components/FloatingWhatsApp/FloatingWhatsApp'
import StickyCTA from './Components/StickyCTA/StickyCTA'

function App() {
  return (
    <div className="min-h-screen bg-navy font-body">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <BeforeAfter />
        <Services />
        <Results />
        <Process />
        <Packages />
        <Trust />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StickyCTA />
    </div>
  )
}

export default App