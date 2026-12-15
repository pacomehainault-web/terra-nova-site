import { useState, type CSSProperties } from 'react'
import { FAQ } from '../content'
import { SectionHead } from './ui'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-titre" className="on-paper bg-paper px-5 py-24 text-ink sm:px-8 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <SectionHead
          id="faq-titre"
          eyebrow={FAQ.eyebrow}
          start={FAQ.titleStart}
          accent={FAQ.titleAccent}
          className="lg:sticky lg:top-36 lg:self-start"
        />

        <ul>
          {FAQ.items.map((item, i) => {
            const isOpen = open === i
            return (
              <li
                key={item.q}
                data-reveal
                style={{ '--i': i } as CSSProperties}
                className="border-t border-ink/12 last:border-b"
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-[-0.02em] sm:py-7 sm:text-xl"
                  >
                    {item.q}
                    <span
                      aria-hidden="true"
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen ? 'border-ink bg-ink text-lime' : 'border-ink/20 text-ink'
                      }`}
                    >
                      <span className="absolute h-[1.5px] w-3.5 bg-current" />
                      <span
                        className={`absolute h-[1.5px] w-3.5 bg-current transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-0' : 'rotate-90'
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="faq-panel"
                  data-open={isOpen}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 leading-relaxed text-ink/65">{item.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
