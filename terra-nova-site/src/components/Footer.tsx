import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ABOUT, BRAND, FOOTER, LEGAL_PAGES, NAV, formatHours, type LegalSection } from '../content'
import { LegalModal } from './LegalModal'
import { parisWeekday } from '../lib/today'

const heading = 'text-xs font-semibold uppercase tracking-[0.16em] text-white/60'
const link = 'inline-block py-1 text-white/70 transition-colors duration-200 hover:text-lime'

export function Footer() {
  const [legal, setLegal] = useState<LegalSection | null>(null)
  const today = parisWeekday()

  return (
    <footer className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[100rem] overflow-hidden rounded-[28px] bg-ink px-5 pt-16 sm:px-10 lg:rounded-[40px] lg:px-20 lg:pt-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[4fr_2fr_3fr_3fr] lg:gap-10">
          <div>
            <p className="max-w-xs text-lg leading-relaxed tracking-[-0.015em] text-white/80">{FOOTER.baseline}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {FOOTER.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors duration-200 hover:border-white/35 hover:text-white"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Pied de page">
            <h2 className={heading}>Navigation</h2>
            <ul className="mt-4 flex flex-col gap-1.5 text-[0.9375rem]">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#devis" className={link}>
                  Devis gratuit
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="mt-4 flex flex-col gap-1.5 text-[0.9375rem]">
              <li>
                <a href={BRAND.phoneHref} className={link}>
                  Numéro vert · <span className="tabular-nums">{BRAND.phoneLabel}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className={link}>
                  {BRAND.email}
                </a>
              </li>
            </ul>
            <h2 className={`${heading} mt-9`}>Agences</h2>
            <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem] leading-snug text-white/60">
              {ABOUT.agencies.map((agency) => (
                <li key={agency.city}>
                  <span className="font-semibold text-white/85">{agency.city}</span> — {agency.address}, {agency.zip}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Horaires</h2>
            <dl className="mt-5 flex flex-col gap-3 text-[0.9375rem]">
              {FOOTER.hours.map((row) => (
                <div key={row.day} className="flex justify-between gap-4">
                  <dt className={row.days.includes(today) ? 'flex items-center gap-2 text-white' : 'text-white/55'}>
                    {row.days.includes(today) && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />}
                    {row.day}
                  </dt>
                  <dd className={`tabular-nums ${row.days.includes(today) ? 'text-lime' : 'text-white/85'}`}>{formatHours(row)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/12 py-6 text-[0.8125rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Terra Nova. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-x-6">
            {LEGAL_PAGES.map((page) => (
              <a
                key={page.id}
                href={page.href}
                onClick={(e) => {
                  // clic simple : fenêtre sur place ; nouvel onglet ou robot : vraie page
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  setLegal(page.id)
                }}
                className="py-1.5 transition-colors duration-200 hover:text-white"
              >
                {page.title}
              </a>
            ))}
          </div>
        </div>

        {/* Signature : le logo, bord à bord */}
        <img
          src={BRAND.logo}
          alt=""
          aria-hidden="true"
          width={1536}
          height={239}
          loading="lazy"
          decoding="async"
          className="mb-8 mt-6 w-full sm:mb-12 sm:mt-10 lg:mb-16"
        />
      </div>

      <LegalModal section={legal} onClose={() => setLegal(null)} />
    </footer>
  )
}
