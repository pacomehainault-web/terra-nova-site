import type { CSSProperties } from 'react'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../content'
import { SectionHead } from './ui'

export function Testimonials() {
  return (
    <section
      id="temoignages"
      aria-labelledby="temoignages-titre"
      className="on-paper bg-paper px-5 pt-24 text-ink sm:px-8 lg:pt-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHead
          id="temoignages-titre"
          eyebrow={TESTIMONIALS.eyebrow}
          start={TESTIMONIALS.titleStart}
          accent={TESTIMONIALS.titleAccent}
          className="max-w-3xl"
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-5">
          {TESTIMONIALS.items.map((item, i) => (
            <li key={item.name} data-reveal style={{ '--i': i % 2 } as CSSProperties}>
              <figure className="flex h-full flex-col rounded-[28px] bg-paper-2 p-7 sm:p-10">
                <div className="flex gap-1 text-ink" role="img" aria-label="Note : 5 étoiles sur 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-6 text-lg leading-relaxed tracking-[-0.015em] sm:text-xl sm:leading-relaxed">
                  « {item.text} »
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-8 text-sm font-semibold">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-xs text-lime"
                  >
                    {item.name.charAt(0)}
                  </span>
                  {item.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
