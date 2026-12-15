import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'
import { CHALEUR } from '../content'
import { House } from './House'

/**
 * Par où s'échappe la chaleur : un schéma lisible d'un seul regard, sans rien
 * à manipuler. Chaque pastille du dessin renvoie à une ligne de la légende.
 */
export function Chaleur() {
  return (
    <section id="comprendre" aria-labelledby="chaleur-titre" className="relative bg-ink px-5 py-24 sm:px-8 lg:py-36">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p data-reveal className="eyebrow">
            {CHALEUR.eyebrow}
          </p>
          <h2 data-reveal style={{ '--i': 1 } as CSSProperties} id="chaleur-titre" className="display display-section mt-5">
            {CHALEUR.titleStart} <em className="serif">{CHALEUR.titleAccent}</em>
            {CHALEUR.titleEnd}
          </h2>
          <p data-reveal style={{ '--i': 2 } as CSSProperties} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            {CHALEUR.sub}
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <figure className="relative">
            <figcaption className="readout text-white/40">{CHALEUR.figure}</figcaption>
            <House
              active={CHALEUR.losses.map((l) => l.zone)}
              markers={CHALEUR.losses}
              className="mt-2 w-full"
            />
          </figure>

          <div>
            <ol>
              {CHALEUR.losses.map((loss, i) => (
                <li
                  key={loss.n}
                  data-reveal
                  style={{ '--i': i } as CSSProperties}
                  className="flex items-center gap-5 border-t border-white/12 py-5 last:border-b sm:gap-6 sm:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-base font-bold text-ink"
                  >
                    {loss.n}
                  </span>
                  <p className="flex flex-1 flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="display whitespace-nowrap text-4xl text-white sm:text-5xl">{loss.value}</span>
                    <span className="text-lg text-white/70">{loss.label}</span>
                  </p>
                </li>
              ))}
            </ol>
            <p data-reveal className="mt-5 text-sm leading-relaxed text-white/45">
              {CHALEUR.note}
            </p>
            <p data-reveal className="mt-8 text-xl font-medium leading-snug tracking-[-0.02em] text-white">
              {CHALEUR.conclusion}
            </p>
            <a data-reveal href="#prestations" className="btn btn-primary mt-7">
              {CHALEUR.cta}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
