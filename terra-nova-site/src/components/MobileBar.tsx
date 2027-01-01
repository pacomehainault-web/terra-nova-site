import { useEffect, useState } from 'react'
import { ArrowUpRight, Phone } from 'lucide-react'
import { BRAND } from '../content'

/**
 * Téléphone uniquement : appeler ou demander un devis, toujours sous le pouce.
 * Apparaît après le premier écran, s'efface quand le formulaire est visible.
 */
export function MobileBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('#accueil')
    const ends = [document.querySelector('#devis'), document.querySelector('footer')].filter(Boolean) as Element[]
    if (!hero || !('IntersectionObserver' in window)) return
    let pastHero = false
    const near = new Set<Element>()
    const update = () => setShown(pastHero && near.size === 0)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting
        else if (e.isIntersecting) near.add(e.target)
        else near.delete(e.target)
      }
      update()
    })
    io.observe(hero)
    ends.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div
      inert={!shown}
      className={`mobile-bar fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-white/10 bg-ink/90 p-1.5 backdrop-blur-xl lg:hidden ${shown ? 'is-shown' : ''}`}
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <a
        href={BRAND.phoneHref}
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white"
      >
        <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
        Appeler
      </a>
      <a
        href="#devis"
        className="flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-lime text-sm font-semibold text-ink"
      >
        Devis gratuit
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
