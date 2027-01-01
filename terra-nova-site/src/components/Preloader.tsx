import { useEffect, useRef, useState } from 'react'
import { BRAND } from '../content'
import { clamp, easeOutCubic, prefersReducedMotion } from '../lib/scroll'

const ready = () => document.documentElement.classList.add('is-ready')

const alreadySeen = () => {
  try {
    return sessionStorage.getItem('tn-intro') === '1'
  } catch {
    return false
  }
}

/** Écran d'ouverture : une seconde, une fois par visite (jamais sur un lien direct), puis le rideau se lève. */
export function Preloader() {
  const [show, setShow] = useState(() => !prefersReducedMotion() && !alreadySeen() && window.location.hash.length < 2)
  const [leaving, setLeaving] = useState(false)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!show) {
      ready()
      return
    }
    let raf = 0
    let start = 0
    let done: ReturnType<typeof setTimeout>
    const tick = (time: number) => {
      if (!start) start = time
      const t = clamp((time - start) / 1100)
      const v = easeOutCubic(t)
      if (count.current) count.current.textContent = String(Math.round(v * 100)).padStart(3, '0')
      if (bar.current) bar.current.style.transform = `scaleX(${v})`
      if (t < 1) {
        raf = requestAnimationFrame(tick)
        return
      }
      setLeaving(true)
      ready()
      try {
        sessionStorage.setItem('tn-intro', '1')
      } catch {
        /* stockage indisponible : l'intro rejouera, sans gravité */
      }
      done = setTimeout(() => setShow(false), 950)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(done)
    }
  }, [show])

  if (!show) return null

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <img src={BRAND.logo} alt="" width={1536} height={239} className="w-[min(60vw,22rem)]" />
      <span className="relative mt-8 block h-px w-[min(60vw,22rem)] bg-white/12">
        <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-lime" />
      </span>
      <p className="readout mt-4 flex w-[min(60vw,22rem)] justify-between text-white/60">
        <span>Rénovation énergétique</span>
        <span ref={count}>000</span>
      </p>
    </div>
  )
}
