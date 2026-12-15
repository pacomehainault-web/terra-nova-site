import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { PRESTATIONS } from '../content'
import { clamp, pinProgress, scrollToTarget, track } from '../lib/scroll'
import { SectionHead } from './ui'
import { House } from './House'

const ITEMS = PRESTATIONS.items
const TOTAL = ITEMS.length

/**
 * Le moment de scroll du site : la maison se rénove. La scène s'épingle et
 * chaque cran de défilement allume un poste de travaux sur le plan, avec sa
 * fiche. Fonctionne à l'identique sur téléphone (plan en haut, fiche dessous).
 */
export function Prestations() {
  const stage = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLSpanElement>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const el = stage.current
    if (!el) return
    let current = 0
    return track(el, (rect, vh) => {
      const p = pinProgress(rect, vh)
      if (rail.current) rail.current.style.transform = `scaleX(${p})`
      const next = Math.min(TOTAL - 1, Math.floor(p * TOTAL))
      if (next === current) return
      current = next
      setStep(next) // seulement quand on change d'étape
    })
  }, [])

  const goTo = (i: number) => {
    const el = stage.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToTarget(top + clamp((i + 0.5) / TOTAL) * (el.offsetHeight - window.innerHeight))
  }

  return (
    <section id="prestations" aria-labelledby="prestations-titre" className="relative bg-ink">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-4 pt-24 sm:px-8 lg:pt-36">
        <SectionHead
          id="prestations-titre"
          eyebrow={PRESTATIONS.eyebrow}
          start={PRESTATIONS.titleStart}
          accent={PRESTATIONS.titleAccent}
          sub={PRESTATIONS.sub}
          className="max-w-3xl"
        />
      </div>

      <div ref={stage} className="relative h-[520svh] lg:h-[560svh]">
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-5 pb-[5.25rem] pt-20 sm:px-8 sm:pt-24 lg:pb-8">
          <div className="mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[minmax(0,1fr)_auto] gap-4 lg:grid-cols-[5fr_7fr] lg:grid-rows-1 lg:gap-12">
            {/* Le plan */}
            <figure className="relative flex min-h-0 items-center justify-center lg:order-2">
              <House active={ITEMS[step].zone} className="h-full max-h-full w-full" />
              <figcaption className="readout absolute left-0 top-0 text-white/40">{PRESTATIONS.figure}</figcaption>
            </figure>

            {/* Les fiches : une seule visible à la fois */}
            <div className="relative h-[14.5rem] sm:h-[14rem] lg:order-1 lg:h-auto">
              {ITEMS.map((item, i) => (
                <article
                  key={item.zone}
                  aria-hidden={i !== step}
                  className={`stage-card absolute inset-0 flex flex-col lg:justify-center ${i === step ? 'is-active' : ''}`}
                >
                  <p className="readout flex items-center gap-3 text-lime">
                    <span className="text-white/40">
                      0{i + 1} / 0{TOTAL}
                    </span>
                    {item.label}
                  </p>
                  <h3 className="display mt-3 text-[1.625rem] leading-[1.05] sm:text-4xl lg:mt-5 lg:text-[3.25rem] lg:[@media(max-height:740px)]:text-[2.375rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-white/60 lg:mt-5 lg:text-[1.0625rem]">
                    {item.text}
                  </p>

                  <div className="mt-4 flex items-end gap-6 lg:mt-10 lg:[@media(max-height:740px)]:mt-5">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={640}
                      height={665}
                      loading="lazy"
                      decoding="async"
                      className="hidden h-36 w-48 rounded-2xl object-cover lg:block lg:[@media(max-height:740px)]:h-24 lg:[@media(max-height:740px)]:w-32"
                    />
                    {item.stat && (
                      <p className="flex items-baseline gap-3 lg:block">
                        <span className="display whitespace-nowrap text-3xl text-lime lg:text-5xl">{item.stat.value}</span>
                        <span className="block max-w-[14rem] text-[0.8125rem] leading-snug text-white/55 lg:mt-2">
                          {item.stat.label}
                          <sup>*</sup>
                        </span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Rail de progression : six crans cliquables */}
          <div className="mx-auto mt-4 w-full max-w-7xl lg:mt-6">
            <div className="relative h-px bg-white/12">
              <span ref={rail} className="absolute inset-0 origin-left scale-x-0 bg-lime" />
            </div>
            <div className="mt-3 flex items-start justify-between gap-2">
              <ol className="flex flex-1 gap-1 sm:gap-6">
                {ITEMS.map((item, i) => (
                  <li key={item.zone} className="flex-1 lg:flex-none">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === step ? 'step' : undefined}
                      className={`readout w-full py-1 text-left transition-colors duration-300 ${
                        i === step ? 'text-white' : 'text-white/35 hover:text-white/70'
                      }`}
                    >
                      <span className="lg:hidden">0{i + 1}</span>
                      <span className="hidden lg:inline">
                        0{i + 1} {item.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <a href="#devis" className="readout hidden items-center gap-2 py-1 text-lime sm:inline-flex">
                {PRESTATIONS.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-1 text-[0.6875rem] leading-snug text-white/35" style={{ minHeight: '1.8em' } as CSSProperties}>
              {ITEMS[step].stat ? `* ${PRESTATIONS.statNote}` : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
