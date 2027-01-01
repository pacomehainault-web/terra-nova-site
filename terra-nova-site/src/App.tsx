import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Marquee } from './components/Marquee'
import { MobileBar } from './components/MobileBar'
import { Hero } from './components/Hero'
import { Methode } from './components/Methode'
import { Prestations } from './components/Prestations'
import { Chaleur } from './components/Chaleur'
import { Aides } from './components/Aides'
import { About } from './components/About'
import { Testimonials } from './components/Testimonials'
import { Faq } from './components/Faq'
import { Devis } from './components/Devis'
import { Footer } from './components/Footer'
import { jumpTo, scrollToTarget, startScroll } from './lib/scroll'
import { watchReveals } from './lib/reveal'

function App() {
  useEffect(() => {
    const stopScroll = startScroll()
    const stopReveals = watchReveals()

    // Les liens internes glissent jusqu'à leur section
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!hash || hash === '#' || !document.querySelector(hash)) return
      e.preventDefault()
      history.pushState(null, '', hash)
      // laisse le temps à un menu ouvert de libérer le défilement
      requestAnimationFrame(() => scrollToTarget(hash === '#accueil' ? 0 : hash))
    }
    document.addEventListener('click', onClick)

    // Arrivée directe sur une section : le navigateur ne la trouve pas tout seul,
    // la page n'étant pas encore construite. On recale une fois les polices prêtes.
    const { hash } = window.location
    if (hash.length > 1) {
      jumpTo(hash)
      const startY = window.scrollY
      document.fonts.ready.then(() => {
        if (Math.abs(window.scrollY - startY) < 4) jumpTo(hash)
      })
    }

    return () => {
      document.removeEventListener('click', onClick)
      stopReveals()
      stopScroll()
    }
  }, [])

  return (
    <>
      <Preloader />
      <a
        href="#contenu"
        className="btn btn-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60]"
      >
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu">
        <Hero />
        <Marquee />
        <Methode />
        <Chaleur />
        <Prestations />
        <About />
        <Aides />
        <Testimonials />
        <Faq />
        <Devis />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

export default App
