import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { ArrowUpRight, Menu, PhoneCall, X } from 'lucide-react'
import logo from '../assets/logo.webp'

const LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Prestations', href: '#prestations' },
  { label: 'Aides Financières', href: '#aides' },
  { label: 'Qui sommes-nous ?', href: '#qui-sommes-nous' },
  { label: 'FAQ', href: '#faq' },
]

export function LiquidGlassNav() {
  const scope = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      gsap.from('[data-nav-piece]', {
        y: -12,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      })
    },
    { scope },
  )

  return (
    <div
      ref={scope}
      className="sticky top-0 z-50 flex items-center justify-between gap-4 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5"
    >
      <a
        href="#accueil"
        data-nav-piece
        className="glass flex h-11 shrink-0 items-center rounded-full px-4 shadow-lg shadow-black/20"
      >
        <img src={logo} alt="Terra Nova" className="h-5 w-auto sm:h-6" />
      </a>

      <nav
        data-nav-piece
        className="glass hidden items-center gap-1 rounded-full p-1.5 shadow-xl shadow-black/20 lg:flex"
      >
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#devis"
          className="ml-1 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-900/40 transition-all hover:from-emerald-400 hover:to-emerald-500"
        >
          Devis Gratuit
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>

      <div data-nav-piece className="hidden shrink-0 items-center gap-2 sm:flex lg:hidden">
        <a
          href="tel:0800717897"
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-white/90 shadow-lg shadow-black/20"
          aria-label="Appeler le numéro vert"
        >
          <PhoneCall className="h-4 w-4" />
        </a>
      </div>

      <button
        type="button"
        data-nav-piece
        onClick={() => setOpen((v) => !v)}
        className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg shadow-black/20 lg:hidden"
        aria-label="Ouvrir le menu"
        aria-expanded={open}
      >
        {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
      </button>

      {open && (
        <div className="absolute left-4 right-4 top-[calc(100%+0.5rem)] flex flex-col gap-1 rounded-3xl border border-white/15 bg-neutral-950/90 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#devis"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-3 text-base font-semibold text-white shadow-md"
          >
            Devis Gratuit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </div>
  )
}
