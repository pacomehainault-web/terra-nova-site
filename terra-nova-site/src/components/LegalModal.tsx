import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

type Section = 'mentions' | 'confidentialite'

const SECTIONS: { id: Section; title: string }[] = [
  { id: 'mentions', title: 'Mentions légales' },
  { id: 'confidentialite', title: 'Confidentialité & cookies' },
]

export function LegalModal({
  open,
  onClose,
  initialSection,
}: {
  open: boolean
  onClose: () => void
  initialSection: Section
}) {
  const refs = useRef<Record<Section, HTMLDivElement | null>>({
    mentions: null,
    confidentialite: null,
  })

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const id = requestAnimationFrame(() => {
      refs.current[initialSection]?.scrollIntoView({ block: 'start' })
    })
    return () => {
      document.body.style.overflow = ''
      cancelAnimationFrame(id)
    }
  }, [open, initialSection])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
          <div className="flex gap-2">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => refs.current[s.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                {s.title}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-8 text-sm leading-relaxed text-white/65 sm:px-8">
          <div ref={(el) => { refs.current.mentions = el }} className="scroll-mt-4">
            <h2 className="text-xl font-bold text-white">Mentions légales</h2>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Éditeur du site
            </h3>
            <p className="mt-2">
              Le site est édité par <strong className="text-white">TERRA NOVA</strong>,
              Société par Actions Simplifiée (SAS) au capital de 10 059 500 €.
            </p>
            <ul className="mt-3 flex flex-col gap-1">
              <li>Siège social : 3 route de la Confluence, 49000 Écouflant</li>
              <li>RCS Lille Métropole 424 761 419 00045 — SIREN 424 761 419</li>
              <li>Code APE : 6202A</li>
              <li>N° TVA intracommunautaire : FR 22 424 761 419</li>
              <li>Téléphone (numéro vert) : 0800 717 897</li>
              <li>Email : info@terranova-france.fr</li>
            </ul>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Hébergement
            </h3>
            <p className="mt-2">
              Le site est hébergé par OVH SAS, 2 rue Kellermann, 59100
              Roubaix, France.
            </p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Propriété intellectuelle
            </h3>
            <p className="mt-2">
              L'ensemble des contenus présents sur ce site (textes, images,
              logos, chartes graphiques) est la propriété exclusive de Terra
              Nova, sauf mention contraire, et ne peut être reproduit sans
              autorisation préalable.
            </p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Liens hypertextes
            </h3>
            <p className="mt-2">
              Terra Nova ne peut être tenue responsable des liens hypertextes
              présents sur le site pointant vers d'autres ressources
              présentes sur le réseau Internet.
            </p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Litiges & droit applicable
            </h3>
            <p className="mt-2">
              En cas de litige, une solution amiable pourra être recherchée
              avant toute action judiciaire, notamment auprès de la
              Commission Paritaire de Médiation de la Vente Directe (CPMVD)
              à Paris. Le présent site est soumis au droit français.
            </p>
          </div>

          <div
            ref={(el) => { refs.current.confidentialite = el }}
            className="mt-10 scroll-mt-4 border-t border-white/10 pt-8"
          >
            <h2 className="text-xl font-bold text-white">Confidentialité & cookies</h2>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Données personnelles
            </h3>
            <p className="mt-2">
              Conformément à la loi « Informatique et Libertés » et au
              Règlement Général sur la Protection des Données (RGPD), les
              informations recueillies via nos formulaires (devis, contact)
              sont nécessaires au traitement de votre demande par Terra
              Nova. Elles ne sont ni cédées ni vendues à des tiers.
            </p>
            <p className="mt-2">
              Terra Nova a procédé à une déclaration auprès de la CNIL
              (n° 1749048). Vous disposez d'un droit d'accès, de
              rectification, d'opposition et de suppression de vos données,
              exerçable à tout moment par email à info@terranova-france.fr.
            </p>

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Cookies
            </h3>
            <p className="mt-2">
              Le site peut utiliser des cookies techniques nécessaires à la
              gestion de votre navigation et de vos demandes de devis. Vous
              pouvez configurer votre navigateur pour refuser ces cookies,
              au risque de dégrader certaines fonctionnalités du site.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
