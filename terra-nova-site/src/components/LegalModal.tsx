import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { lockScroll } from '../lib/scroll'

export type LegalSection = 'mentions' | 'confidentialite'

const TABS: { id: LegalSection; title: string }[] = [
  { id: 'mentions', title: 'Mentions légales' },
  { id: 'confidentialite', title: 'Confidentialité & cookies' },
]

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-lime">{children}</h3>
)

export function LegalModal({ section, onClose }: { section: LegalSection | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const refs = useRef<Record<LegalSection, HTMLDivElement | null>>({ mentions: null, confidentialite: null })

  useEffect(() => {
    const el = dialog.current
    if (!el || !section) return
    if (!el.open) el.showModal()
    lockScroll(true)
    refs.current[section]?.scrollIntoView({ block: 'start' })
    return () => {
      lockScroll(false)
      if (el.open) el.close()
    }
  }, [section])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-label="Informations légales"
      className="m-auto max-h-[88svh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-0 text-white backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:flex open:flex-col"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-7">
        <div className="flex flex-wrap gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => refs.current[tab.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="rounded-full px-3 py-2 text-[0.8125rem] font-medium text-white/60 transition-colors duration-200 hover:bg-white/10 hover:text-white"
            >
              {tab.title}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-white/80 transition-colors duration-200 hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div data-lenis-prevent className="overflow-y-auto overscroll-contain px-5 py-8 text-[0.9375rem] leading-relaxed text-white/65 sm:px-9">
        <div ref={(el) => { refs.current.mentions = el }} className="scroll-mt-6">
          <h2 className="display text-3xl text-white">Mentions légales</h2>

          <H3>Éditeur du site</H3>
          <p className="mt-3">
            Le site est édité par <strong className="text-white">TERRA NOVA</strong>, Société par Actions Simplifiée
            (SAS) au capital de 10 059 500 €.
          </p>
          <ul className="mt-3 flex flex-col gap-1">
            <li>Siège social : 3 route de la Confluence, 49000 Écouflant</li>
            <li>RCS Lille Métropole 424 761 419 00045 — SIREN 424 761 419</li>
            <li>Code APE : 6202A</li>
            <li>N° TVA intracommunautaire : FR 22 424 761 419</li>
            <li>Téléphone (numéro vert) : 0800 717 897</li>
            <li>E-mail : info@terranova-france.fr</li>
          </ul>

          <H3>Hébergement</H3>
          <p className="mt-3">Le site est hébergé par OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.</p>

          <H3>Propriété intellectuelle</H3>
          <p className="mt-3">
            L'ensemble des contenus présents sur ce site (textes, images, logos, chartes graphiques) est la propriété
            exclusive de Terra Nova, sauf mention contraire, et ne peut être reproduit sans autorisation préalable.
          </p>

          <H3>Liens hypertextes</H3>
          <p className="mt-3">
            Terra Nova ne peut être tenue responsable des liens hypertextes présents sur le site pointant vers
            d'autres ressources présentes sur le réseau Internet.
          </p>

          <H3>Litiges & droit applicable</H3>
          <p className="mt-3">
            En cas de litige, une solution amiable pourra être recherchée avant toute action judiciaire, notamment
            auprès de la Commission Paritaire de Médiation de la Vente Directe (CPMVD) à Paris. Le présent site est
            soumis au droit français.
          </p>
        </div>

        <div
          ref={(el) => { refs.current.confidentialite = el }}
          className="mt-12 scroll-mt-6 border-t border-white/10 pt-10"
        >
          <h2 className="display text-3xl text-white">Confidentialité & cookies</h2>

          <H3>Données personnelles</H3>
          <p className="mt-3">
            Conformément à la loi « Informatique et Libertés » et au Règlement Général sur la Protection des Données
            (RGPD), les informations recueillies via nos formulaires (devis, contact) sont nécessaires au traitement
            de votre demande par Terra Nova. Elles ne sont ni cédées ni vendues à des tiers.
          </p>
          <p className="mt-3">
            Terra Nova a procédé à une déclaration auprès de la CNIL (n° 1749048). Vous disposez d'un droit d'accès,
            de rectification, d'opposition et de suppression de vos données, exerçable à tout moment par e-mail à
            info@terranova-france.fr.
          </p>

          <H3>Cookies</H3>
          <p className="mt-3">
            Le site peut utiliser des cookies techniques nécessaires à la gestion de votre navigation et de vos
            demandes de devis. Vous pouvez configurer votre navigateur pour refuser ces cookies, au risque de dégrader
            certaines fonctionnalités du site.
          </p>
        </div>
      </div>
    </dialog>
  )
}
