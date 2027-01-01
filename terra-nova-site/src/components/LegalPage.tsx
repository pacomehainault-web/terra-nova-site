import { ArrowLeft } from 'lucide-react'
import { BRAND, LEGAL_PAGES, type LegalSection } from '../content'
import { LegalText } from './LegalContent'

/** Les informations légales sur leur propre adresse, lisibles et partageables. */
export function LegalPage({ section }: { section: LegalSection }) {
  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col px-5 py-8 sm:px-8 sm:py-12">
      <header className="flex items-center justify-between gap-4">
        <a href="/" aria-label="Terra Nova — retour à l'accueil" className="py-2">
          <img src={BRAND.logo} alt="Terra Nova" width={1536} height={239} className="h-5 w-auto sm:h-6" />
        </a>
        <a href="/" className="btn btn-ghost !min-h-11 !px-5 !text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Accueil
        </a>
      </header>

      <main className="flex-1 py-14 text-[0.9375rem] leading-relaxed text-white/70 sm:py-20 sm:text-base">
        <LegalText section={section} level={1} />
      </main>

      <footer className="flex flex-wrap gap-x-6 gap-y-1 border-t border-white/12 pt-6 text-sm text-white/60">
        {LEGAL_PAGES.filter((page) => page.id !== section).map((page) => (
          <a key={page.id} href={page.href} className="py-2 transition-colors duration-200 hover:text-white">
            {page.title}
          </a>
        ))}
        <a href="/#devis" className="py-2 transition-colors duration-200 hover:text-white">
          Devis gratuit
        </a>
        <a href={BRAND.phoneHref} className="py-2 tabular-nums transition-colors duration-200 hover:text-white">
          {BRAND.phoneLabel}
        </a>
      </footer>
    </div>
  )
}
