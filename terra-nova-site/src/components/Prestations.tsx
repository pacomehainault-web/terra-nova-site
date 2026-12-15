import { useEffect, useRef, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { PRESTATIONS } from '../content'
import { clamp, pinProgress, prefersReducedMotion, range, track } from '../lib/scroll'
import { SectionHead } from './ui'

const TOTAL = PRESTATIONS.items.length
const FOCUS = 0.6 // ligne de mise au point, en fraction de la largeur d'écran

/**
 * Le moment de scroll du site : sur ordinateur, la section s'épingle et les
 * six métiers défilent de côté. Sur téléphone et tablette, c'est un carrousel
 * que l'on fait glisser au doigt, sans détourner le défilement.
 */
export function Prestations() {
  const section = useRef<HTMLElement>(null)
  const trackEl = useRef<HTMLOListElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const now = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sec = section.current
    const row = trackEl.current
    if (!sec || !row) return
    const cards = Array.from(row.children) as HTMLElement[]
    const imgs = cards.map((c) => c.querySelector('img') as HTMLImageElement)
    const wide = matchMedia('(min-width: 1024px)')
    const calm = prefersReducedMotion()
    let current = -1

    const readout = (k: number, index: number) => {
      if (bar.current) bar.current.style.transform = `scaleX(${k})`
      if (index !== current && now.current) {
        current = index
        now.current.textContent = String(index + 1).padStart(2, '0')
      }
    }

    const reset = () => {
      row.style.transform = ''
      cards.forEach((c, i) => {
        c.style.opacity = ''
        c.style.transform = ''
        imgs[i].style.transform = ''
      })
    }

    // Ordinateur : le défilement vertical fait glisser la rangée
    const stopPin = track(sec, (rect, vh, vw) => {
      if (!wide.matches) return
      const k = range(pinProgress(rect, vh), 0.03, 0.97)
      const travel = Math.max(0, row.offsetLeft + row.offsetWidth - vw + 40)
      row.style.transform = `translate3d(${-k * travel}px, 0, 0)`
      const rects = cards.map((c) => c.getBoundingClientRect()) // lire, puis écrire
      rects.forEach((r, i) => {
        const off = (r.left + r.width / 2 - vw * FOCUS) / vw
        const a = clamp(Math.abs(off) * 1.5)
        cards[i].style.opacity = String(1 - a * 0.6)
        cards[i].style.transform = `scale(${1 - a * 0.06})`
        if (!calm) imgs[i].style.transform = `translate3d(${off * -50}px, 0, 0) scale(1.14)`
      })
      readout(k, Math.round(k * (TOTAL - 1)))
    })

    // Téléphone : le compteur suit le glissement du doigt
    const onSwipe = () => {
      if (wide.matches) return
      const max = row.scrollWidth - row.clientWidth
      const k = max > 0 ? clamp(row.scrollLeft / max) : 0
      readout(k, Math.round(k * (TOTAL - 1)))
    }
    const onMode = () => {
      current = -1
      reset()
      row.scrollLeft = 0
      onSwipe()
    }
    row.addEventListener('scroll', onSwipe, { passive: true })
    wide.addEventListener('change', onMode)
    onSwipe()

    return () => {
      stopPin()
      row.removeEventListener('scroll', onSwipe)
      wide.removeEventListener('change', onMode)
      reset()
    }
  }, [])

  return (
    <section
      id="prestations"
      ref={section}
      aria-labelledby="prestations-titre"
      className="relative bg-ink lg:h-[430svh]"
    >
      <div className="py-24 lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden lg:py-0">
        <div className="relative z-10 px-5 sm:px-8 lg:flex lg:h-full lg:w-[36vw] lg:shrink-0 lg:flex-col lg:justify-center lg:bg-ink lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 lg:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-full hidden w-24 bg-gradient-to-r from-ink to-transparent lg:block"
          />
          <SectionHead
            id="prestations-titre"
            eyebrow={PRESTATIONS.eyebrow}
            start={PRESTATIONS.titleStart}
            accent={PRESTATIONS.titleAccent}
            sub={PRESTATIONS.sub}
          />
          <div data-reveal style={{ '--i': 3 } as CSSProperties} className="mt-9 flex items-center gap-6">
            <a href="#devis" className="btn btn-ghost">
              {PRESTATIONS.cta}
              <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
            </a>
            <p aria-hidden="true" className="flex items-center gap-3 whitespace-nowrap text-xs font-semibold tabular-nums tracking-[0.14em] text-white/50">
              <span>
                <span ref={now} className="text-white">
                  01
                </span>{' '}
                / 0{TOTAL}
              </span>
              <span className="relative h-px w-14 bg-white/15 sm:w-20">
                <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-lime" />
              </span>
            </p>
          </div>
        </div>

        <ol
          ref={trackEl}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:scroll-px-8 sm:gap-6 sm:px-8 lg:mt-0 lg:w-max lg:shrink-0 lg:snap-none lg:gap-7 lg:overflow-visible lg:px-0 lg:pl-20 lg:pt-16 lg:will-change-transform"
        >
          {PRESTATIONS.items.map((item, i) => (
            <li
              key={item.label}
              className="w-[78vw] max-w-[21rem] shrink-0 snap-start lg:w-[clamp(17rem,23vw,22rem)] lg:max-w-none lg:origin-bottom"
            >
              <article>
                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-2 lg:[@media(max-height:800px)]:aspect-[5/4.6]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={640}
                    height={665}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                  <span className="tabular-nums text-white/40">0{i + 1}</span>
                  {item.label}
                </p>
                <h3 className="mt-3 text-[1.375rem] font-medium leading-[1.15] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-white/55">{item.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
