import type { CSSProperties } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { BRAND, HERO, STATS } from '../content'
import { Counter, ParallaxImage } from './ui'
import { todayHours } from '../lib/today'

const d = (ms: number) => ({ '--d': ms }) as CSSProperties

export function Hero() {
  const words = HERO.titleStart.split(' ')

  return (
    <section id="accueil" className="relative bg-ink px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
      <div className="blueprint pointer-events-none absolute inset-x-0 top-0 h-[70rem] max-h-full" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-start justify-between gap-6">
          <p className="eyebrow enter-up" style={d(250)}>
            {HERO.eyebrow}
          </p>
          <dl className="readout enter-up hidden gap-x-10 text-white/45 sm:flex" style={d(450)}>
            <div>
              <dt>Agences</dt>
              <dd className="mt-1 text-white/85">Rennes · Angers · Cholet</dd>
            </div>
            <div>
              <dt>Aujourd'hui</dt>
              <dd className="mt-1 text-white/85">{todayHours()}</dd>
            </div>
          </dl>
        </div>

        <h1 className="display display-hero mt-6 max-w-[14ch] sm:mt-8">
          {words.map((word, i) => (
            <span key={i}>
              <span className="line-mask !inline-block align-bottom">
                <span style={d(350 + i * 70)}>{word}</span>
              </span>{' '}
            </span>
          ))}
          <span className="line-mask !inline-block align-bottom">
            <span style={d(350 + words.length * 70)}>
              <em className="serif">{HERO.titleAccent}</em>.
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="enter-up max-w-md text-[1.0625rem] leading-relaxed text-white/65 sm:text-lg" style={d(750)}>
            {HERO.sub}
          </p>
          <div className="enter-up flex flex-col gap-3 sm:flex-row sm:items-center" style={d(850)}>
            <a href="#devis" className="btn btn-primary">
              {HERO.cta}
              <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
            </a>
            <a href={BRAND.phoneHref} className="btn btn-ghost">
              <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
              <span className="tabular-nums">{BRAND.phoneLabel}</span>
            </a>
          </div>
        </div>

        <div className="crop-marks enter-fade relative mt-12 sm:mt-16" style={d(900)}>
          <ParallaxImage
            src={HERO.image}
            alt={HERO.imageAlt}
            width={1536}
            height={1152}
            eager
            grow
            className="aspect-[4/5] origin-top sm:aspect-[16/10] lg:aspect-[16/9]"
            imgClassName="object-[38%_50%] sm:object-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent"
            />
            <p className="readout absolute bottom-5 left-5 text-white/85 sm:bottom-7 sm:left-8">
              Fig. 00 — {HERO.imageCaption}
            </p>
            <p className="readout absolute bottom-5 right-5 hidden text-white/85 sm:bottom-7 sm:right-8 sm:block">
              {HERO.ctaNote}
            </p>
          </ParallaxImage>
        </div>

        <dl className="mt-12 grid grid-cols-1 sm:mt-16 sm:grid-cols-3 sm:gap-8">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-reveal
              style={{ '--i': i } as CSSProperties}
              className="flex flex-row-reverse items-baseline justify-between gap-4 border-t border-white/12 py-5 sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-2 sm:py-6"
            >
              <dt className="text-sm text-white/55">{stat.label}</dt>
              <dd className="display text-[2.75rem] sm:text-6xl lg:text-7xl">
                <Counter value={stat.value} />
                {stat.suffix && <span className="text-lime">{stat.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
