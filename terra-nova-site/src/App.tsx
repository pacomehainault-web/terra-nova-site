import { LiquidGlassNav } from './components/LiquidGlassNav'
import { Hero } from './components/Hero'
import { Accompagnement } from './components/Accompagnement'
import { StackedCards } from './components/StackedCards'
import { TrustSection } from './components/TrustSection'
import { QuiSommesNous } from './components/QuiSommesNous'
import { Testimonials } from './components/Testimonials'
import { Faq } from './components/Faq'
import { DevisCta } from './components/DevisCta'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#050706] text-white">
      <LiquidGlassNav />
      <main>
        <Hero />
        <Accompagnement />
        <StackedCards />
        <TrustSection />
        <QuiSommesNous />
        <Testimonials />
        <Faq />
        <DevisCta />
      </main>
      <Footer />
    </div>
  )
}

export default App
