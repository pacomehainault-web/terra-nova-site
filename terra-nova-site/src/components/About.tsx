import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ABOUT } from '../content'
import { ParallaxImage, SectionHead } from './ui'

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export function About() {
  return (
    <section id="qui-sommes-nous" aria-labelledby="about-titre" className="bg-ink px-5 py-24 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="clip" className="lg:sticky lg:top-28">
            <ParallaxImage src={ABOUT.image} alt={ABOUT.imageAlt} width={780} height={624} className="aspect-[5/4]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent"
              />
              <p className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 sm:bottom-6 sm:left-7">
                {ABOUT.imageCaption}
              </p>
            </ParallaxImage>
          </div>

          <div>
            <SectionHead
              id="about-titre"
              eyebrow={ABOUT.eyebrow}
              start={ABOUT.titleStart}
              accent={ABOUT.titleAccent}
            />
            <p data-reveal className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
              {ABOUT.text}
            </p>
            <dl className="mt-10">
              {ABOUT.points.map((point, i) => (
                <div
                  key={point.title}
                  data-reveal
                  style={{ '--i': i } as CSSProperties}
                  className="grid gap-2 border-t border-white/12 py-6 sm:grid-cols-[2fr_3fr] sm:gap-8"
                >
                  <dt className="font-semibold text-white">{point.title}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-white/60">{point.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20 lg:mt-28">
          <h3 data-reveal className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
            {ABOUT.agenciesTitle}
          </h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {ABOUT.agencies.map((agency, i) => (
              <li key={agency.city} data-reveal style={{ '--i': i } as CSSProperties}>
                <a
                  href={mapsUrl(`Terra Nova, ${agency.address}, ${agency.zip}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-[28px] bg-ink-2 p-7 transition-colors duration-200 hover:bg-ink-3 sm:p-8"
                >
                  <span className="flex items-start justify-between">
                    <span className="display text-4xl sm:text-5xl">{agency.city}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="mt-10 block text-[0.9375rem] leading-relaxed text-white/60">
                    {agency.address}
                    <br />
                    {agency.zip}
                  </span>
                  <span className="sr-only"> — ouvrir l'itinéraire dans Google Maps (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
