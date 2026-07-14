import { useState, type SVGProps } from 'react'
import { Mail, MapPin, PhoneCall } from 'lucide-react'
import logo from '../assets/logo.webp'
import { LegalModal } from './LegalModal'

function Facebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Prestations', href: '#prestations' },
  { label: 'Aides Financières', href: '#aides' },
  { label: 'Qui sommes-nous ?', href: '#qui-sommes-nous' },
  { label: 'FAQ', href: '#faq' },
]

const PRESTATIONS = [
  'Chauffage & Ventilation',
  'Isolation',
  'Eau chaude sanitaire',
  'Énergie solaire',
  'Menuiseries',
  'Toiture & Façade',
]

const AGENCIES = [
  { city: 'Rennes', address: 'Rue Roland Moreno, ZA de l\'Écopole, 35530 Noyal-sur-Vilaine' },
  { city: 'Angers', address: '3 route de la Confluence, 49000 Écouflant' },
  { city: 'Cholet', address: '1 place des Valérianes, 49300 Cholet' },
]

const HOURS = [
  { day: 'Lundi', hours: '08h15 – 18h15' },
  { day: 'Mardi', hours: '08h15 – 17h15' },
  { day: 'Mercredi', hours: '08h30 – 18h30' },
  { day: 'Jeudi', hours: '08h15 – 18h15' },
  { day: 'Vendredi', hours: '09h00 – 16h00' },
  { day: 'Samedi — Dimanche', hours: 'Fermé' },
]

const SOCIALS = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100063722662940' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/terra-novaouest/' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/terranova_france' },
]

export function Footer() {
  const [legal, setLegal] = useState<{ open: boolean; section: 'mentions' | 'confidentialite' }>({
    open: false,
    section: 'mentions',
  })

  return (
    <footer className="relative border-t border-white/10 px-4 pb-8 pt-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img src={logo} alt="Terra Nova" className="h-7 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Experts dans la rénovation, nous vous proposons des solutions
              d'économies d'énergies. Écologie rime enfin avec économies.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-2.5 border-t border-white/10 pt-6">
              {AGENCIES.map((a) => (
                <div key={a.city} className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    <span className="font-semibold text-white/85">{a.city}</span> — {a.address}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Navigation
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-emerald-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Prestations
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {PRESTATIONS.map((p) => (
                <li key={p}>
                  <a href="#prestations" className="text-sm text-white/70 transition-colors hover:text-emerald-300">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Contact
            </h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <a href="tel:0800717897" className="hover:text-emerald-300">
                  Numéro Vert — 0800 717 897
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <a href="mailto:info@terranova-france.fr" className="hover:text-emerald-300">
                  info@terranova-france.fr
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-1.5 border-t border-white/10 pt-5">
              {HOURS.map((h) => (
                <div key={h.day} className="flex items-center justify-between text-xs text-white/50">
                  <span>{h.day}</span>
                  <span className="text-white/70">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Terra Nova. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegal({ open: true, section: 'mentions' })}
              className="hover:text-white/70"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => setLegal({ open: true, section: 'confidentialite' })}
              className="hover:text-white/70"
            >
              Confidentialité & cookies
            </button>
          </div>
        </div>
      </div>

      <LegalModal
        open={legal.open}
        initialSection={legal.section}
        onClose={() => setLegal((s) => ({ ...s, open: false }))}
      />
    </footer>
  )
}
