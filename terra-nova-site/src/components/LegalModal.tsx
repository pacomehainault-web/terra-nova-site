import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { lockScroll } from '../lib/scroll'
import { LEGAL_PAGES, type LegalSection } from '../content'
import { LegalText } from './LegalContent'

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
          {LEGAL_PAGES.map((tab) => (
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
          <LegalText section="mentions" level={2} />
        </div>

        <div
          ref={(el) => { refs.current.confidentialite = el }}
          className="mt-12 scroll-mt-6 border-t border-white/10 pt-10"
        >
          <LegalText section="confidentialite" level={2} />
        </div>
      </div>
    </dialog>
  )
}
