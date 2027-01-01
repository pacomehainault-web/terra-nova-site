import { useState } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { TESTIMONIALS } from '../content'
import { SectionHead } from './ui'

const ITEMS = TESTIMONIALS.items

/** Un avis à la fois, en grand : on lit vraiment ce que disent les clients. */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const item = ITEMS[index]
  const go = (step: number) => setIndex((i) => (i + step + ITEMS.length) % ITEMS.length)

  return (
    <section
      id="temoignages"
      aria-labelledby="temoignages-titre"
      className="on-paper bg-paper px-5 text-ink sm:px-8"
    >
      <div className="mx-auto max-w-7xl border-t border-ink/12 pt-24 lg:pt-36">
        <SectionHead
          id="temoignages-titre"
          eyebrow={TESTIMONIALS.eyebrow}
          start={TESTIMONIALS.titleStart}
          accent={TESTIMONIALS.titleAccent}
          className="max-w-3xl"
        />

        <div
          data-reveal
          className="mt-14 grid gap-10 rounded-[28px] bg-paper-2 p-7 sm:p-12 lg:mt-20 lg:grid-cols-[auto_1fr] lg:gap-20 lg:p-16"
          aria-roledescription="carrousel"
          aria-label="Avis clients"
        >
          <div className="flex items-start justify-between lg:flex-col">
            <span aria-hidden="true" className="serif !text-[6rem] !leading-[0.6] lg:!text-[11rem]">
              “
            </span>
            <p className="readout text-ink/70">
              <span className="text-ink">0{index + 1}</span> / 0{ITEMS.length}
            </p>
          </div>

          <div className="flex min-h-[22rem] flex-col sm:min-h-[17rem]">
            <div aria-live="polite">
              <figure key={index} className="step-in">
                <div className="flex gap-1 text-ink" role="img" aria-label="Note : 5 étoiles sur 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-6 text-[1.375rem] font-medium leading-[1.35] tracking-[-0.025em] sm:text-[1.75rem] lg:text-[2rem]">
                  {item.text}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 text-sm font-semibold">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-xs text-lime"
                  >
                    {item.name.charAt(0)}
                  </span>
                  {item.name}
                </figcaption>
              </figure>
            </div>

            <div className="mt-auto flex items-center justify-between gap-4 pt-10">
              <div className="flex gap-1.5" aria-hidden="true">
                {ITEMS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-10 bg-ink' : 'w-4 bg-ink/20'}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Avis précédent"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors duration-200 hover:bg-ink hover:text-lime"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Avis suivant"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors duration-200 hover:bg-ink hover:text-lime"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
