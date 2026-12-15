import { useEffect, useRef, type CSSProperties } from 'react'
import { METHODE } from '../content'
import { range, track } from '../lib/scroll'
import { SectionHead } from './ui'

/**
 * Le fil de la méthode : un trait vertical se remplit avec le défilement et
 * chaque étape s'allume quand le trait l'atteint.
 */
export function Methode() {
  const list = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const ol = list.current
    const bar = fill.current
    if (!ol || !bar) return
    const steps = Array.from(ol.querySelectorAll<HTMLElement>('[data-step]'))
    let lit = -1
    return track(ol, (rect, vh) => {
      // le trait suit une ligne située aux 62 % de la hauteur d'écran
      const p = range(vh * 0.62 - rect.top, 0, rect.height)
      bar.style.transform = `scaleY(${p})`
      const reached = steps.filter((s) => s.offsetTop <= p * rect.height + 8).length - 1
      if (reached === lit) return
      lit = reached
      steps.forEach((s, i) => s.toggleAttribute('data-lit', i <= reached))
    })
  }, [])

  return (
    <section id="methode" aria-labelledby="methode-titre" className="on-paper bg-paper px-5 pb-24 pt-14 text-ink sm:px-8 lg:pb-36 lg:pt-20">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <SectionHead
          id="methode-titre"
          eyebrow={METHODE.eyebrow}
          start={METHODE.titleStart}
          accent={METHODE.titleAccent}
          sub={METHODE.sub}
          className="lg:sticky lg:top-36 lg:self-start"
        />

        <ol ref={list} className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[1.4375rem] top-0 w-px bg-ink/12 sm:left-[1.6875rem]">
            <span ref={fill} className="absolute inset-0 origin-top scale-y-0 bg-moss" />
          </span>

          {METHODE.steps.map((step, i) => (
            <li
              key={step.title}
              data-step
              className="group relative flex gap-5 pb-12 last:pb-0 sm:gap-8 sm:pb-16"
            >
              <span
                aria-hidden="true"
                className="readout relative z-10 flex h-[2.9375rem] w-[2.9375rem] shrink-0 items-center justify-center rounded-full border border-ink/15 bg-paper text-sm font-semibold tabular-nums text-ink/45 transition-colors duration-500 group-data-[lit]:border-ink group-data-[lit]:bg-ink group-data-[lit]:text-lime sm:h-[3.4375rem] sm:w-[3.4375rem] sm:text-base"
              >
                0{i + 1}
              </span>
              <div data-reveal style={{ '--i': 1 } as CSSProperties} className="pt-2 sm:pt-3">
                <h3 className="display text-2xl sm:text-[2rem]">{step.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-ink/65">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
