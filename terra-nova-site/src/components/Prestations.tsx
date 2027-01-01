import type { CSSProperties } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { PRESTATIONS } from '../content'
import { ParallaxImage, SectionHead } from './ui'

/**
 * Les six métiers, un par un, en grand : une photo, un titre clair, ce que
 * l'on fait concrètement. Rien à manipuler, on lit en descendant.
 */
export function Prestations() {
  return (
    <section id="prestations" aria-labelledby="prestations-titre" className="on-paper bg-paper px-5 py-24 text-ink sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          id="prestations-titre"
          eyebrow={PRESTATIONS.eyebrow}
          start={PRESTATIONS.titleStart}
          accent={PRESTATIONS.titleAccent}
          sub={PRESTATIONS.sub}
          className="max-w-3xl"
        />

        <ol className="mt-16 flex flex-col gap-20 lg:mt-24 lg:gap-32">
          {PRESTATIONS.items.map((item, i) => (
            <li key={item.label} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <div data-reveal="clip" className={i % 2 ? 'lg:order-2' : ''}>
                <ParallaxImage
                  src={item.image}
                  alt={item.alt}
                  width={640}
                  height={665}
                  className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]"
                >
                  <p className="readout absolute left-5 top-5 rounded-full bg-ink/80 px-3 py-1.5 text-white backdrop-blur-sm">
                    0{i + 1} / 0{PRESTATIONS.items.length}
                  </p>
                </ParallaxImage>
              </div>

              <div>
                <p data-reveal className="eyebrow">
                  {item.label}
                </p>
                <h3 data-reveal style={{ '--i': 1 } as CSSProperties} className="display mt-5 text-[2rem] sm:text-5xl">
                  {item.title}
                </h3>
                <p data-reveal style={{ '--i': 2 } as CSSProperties} className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
                  {item.text}
                </p>
                <ul className="mt-7 max-w-lg">
                  {item.points.map((point, k) => (
                    <li
                      key={point}
                      data-reveal
                      style={{ '--i': 2 + k } as CSSProperties}
                      className="flex items-center gap-4 border-t border-ink/12 py-3.5 text-[1.0625rem] font-medium last:border-b"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-lime"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a data-reveal href="#devis" className="btn btn-dark mt-8">
                  {PRESTATIONS.cta}
                  <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
