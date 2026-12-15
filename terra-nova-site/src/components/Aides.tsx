import type { CSSProperties } from 'react'
import { BadgeCheck } from 'lucide-react'
import { AIDES } from '../content'
import { SectionHead } from './ui'

export function Aides() {
  return (
    <section id="aides" aria-labelledby="aides-titre" className="on-paper bg-paper px-5 py-24 text-ink sm:px-8 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          id="aides-titre"
          eyebrow={AIDES.eyebrow}
          start={AIDES.titleStart}
          accent={AIDES.titleAccent}
          className="max-w-4xl"
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-24">
          <div data-reveal className="self-start rounded-[28px] bg-ink p-8 text-white sm:p-10">
            <BadgeCheck className="h-9 w-9 text-lime" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="display mt-8 text-3xl sm:text-4xl">{AIDES.rgeTitle}</h3>
            <p className="mt-4 leading-relaxed text-white/65">{AIDES.rgeText}</p>
          </div>

          <div>
            <p data-reveal className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
              {AIDES.listTitle}
            </p>
            <ul className="mt-5">
              {AIDES.list.map((aide, i) => (
                <li
                  key={aide}
                  data-reveal
                  style={{ '--i': i } as CSSProperties}
                  className="flex items-baseline gap-5 border-t border-ink/12 py-5 last:border-b sm:gap-8 sm:py-7"
                >
                  <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-ink/40">0{i + 1}</span>
                  <span className="display text-[1.75rem] sm:text-4xl lg:text-5xl">{aide}</span>
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-6 max-w-lg text-sm leading-relaxed text-ink/60">
              {AIDES.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
