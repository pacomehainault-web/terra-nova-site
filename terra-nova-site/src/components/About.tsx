import { useState, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ABOUT } from '../content'
import { ParallaxImage, SectionHead } from './ui'

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export function About() {
  const [focus, setFocus] = useState<string | null>(null)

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
              <p className="readout absolute bottom-5 left-5 text-white/85 sm:bottom-6 sm:left-7">
                Fig. 02 — {ABOUT.imageCaption}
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

        <div className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <figure data-reveal className="relative overflow-hidden rounded-[28px] border border-white/10 p-5 sm:p-7">
            <div className="blueprint pointer-events-none absolute inset-0 !mask-none" aria-hidden="true" />
            <figcaption className="readout relative flex justify-between text-white/45">
              <span>Fig. 03 — {ABOUT.agenciesTitle}</span>
              <span>Grand Ouest</span>
            </figcaption>
            <AgencyMap focus={focus} />
          </figure>

          <ul className="grid content-start gap-3">
            {ABOUT.agencies.map((agency, i) => (
              <li key={agency.city} data-reveal style={{ '--i': i } as CSSProperties}>
                <a
                  href={mapsUrl(`Terra Nova, ${agency.address}, ${agency.zip}`)}
                  target="_blank"
                  rel="noreferrer"
                  onPointerEnter={() => setFocus(agency.city)}
                  onPointerLeave={() => setFocus(null)}
                  onFocus={() => setFocus(agency.city)}
                  onBlur={() => setFocus(null)}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-[28px] bg-ink-2 p-6 transition-colors duration-300 hover:bg-ink-3 sm:grid-cols-[auto_1fr_auto] sm:p-8"
                >
                  <span className="display text-4xl sm:w-56 sm:text-5xl">{agency.city}</span>
                  <span className="order-3 col-span-2 text-[0.9375rem] leading-relaxed text-white/60 sm:order-none sm:col-span-1">
                    {agency.address}
                    <br />
                    {agency.zip}
                    <span className="readout mt-2 block text-white/35">
                      {agency.lat.toFixed(2).replace('.', ',')}° N · {Math.abs(agency.lon).toFixed(2).replace('.', ',')}° O
                    </span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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

/* Plan schématique : les trois agences placées à leurs coordonnées réelles. */
const project = (lat: number, lon: number) => ({ x: 200 + (lon + 1.03) * 150, y: 36 + (48.32 - lat) * 222 })

function AgencyMap({ focus }: { focus: string | null }) {
  const points = ABOUT.agencies.map((a) => ({ ...a, ...project(a.lat, a.lon) }))
  const outline = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ') + 'Z'

  return (
    <svg viewBox="0 0 400 360" className="relative mt-4 w-full" role="img" aria-label="Plan : Rennes au nord-ouest, Angers à l'est, Cholet au sud.">
      <path d={outline} fill="rgb(195 216 44 / 0.06)" stroke="rgb(195 216 44 / 0.5)" strokeWidth="1" strokeDasharray="4 6" />
      {/* rose des vents */}
      <g stroke="rgb(255 255 255 / 0.35)" strokeWidth="1" fill="none">
        <path d="M352 318V282M346 290l6-8 6 8" />
      </g>
      <text x="352" y="336" textAnchor="middle" className="readout" fill="rgb(255 255 255 / 0.45)">
        N
      </text>
      {points.map((p) => {
        const on = focus === p.city
        const left = p.x > 230
        return (
          <g key={p.city}>
            <circle cx={p.x} cy={p.y} r="6" fill="#c3d82c" className="map-ping" />
            <circle cx={p.x} cy={p.y} r={on ? 9 : 5} fill="#c3d82c" style={{ transition: 'r 0.3s' }} />
            <circle cx={p.x} cy={p.y} r="16" fill="none" stroke="rgb(195 216 44 / 0.5)" strokeWidth="1" opacity={on ? 1 : 0} style={{ transition: 'opacity 0.3s' }} />
            <text
              x={p.x + (left ? -18 : 18)}
              y={p.y + 5}
              textAnchor={left ? 'end' : 'start'}
              fill={on ? '#c3d82c' : '#fff'}
              style={{ font: '500 17px var(--font-sans)', letterSpacing: '-0.02em', transition: 'fill 0.3s' }}
            >
              {p.city}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
