import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { CheckCircle2, PhoneCall, Send } from 'lucide-react'
import { Select } from './Select'

const PROMISES = [
  'Devis gratuit et sans engagement',
  'Réponse sous 24h ouvrées',
  'Certifié RGE — aides mobilisées',
]

const PROJECT_TYPES = [
  'Chauffage & Ventilation',
  'Isolation',
  'Eau chaude sanitaire',
  'Énergie solaire',
  'Menuiseries',
  'Toiture & Façade',
]

export function DevisCta() {
  const scope = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [projectType, setProjectType] = useState('')
  const [projectTypeError, setProjectTypeError] = useState(false)

  useGSAP(
    () => {
      gsap.from('[data-cta-el]', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 75%',
        },
      })
    },
    { scope },
  )

  return (
    <section id="devis" ref={scope} className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-emerald-950 via-neutral-900 to-neutral-950 p-8 sm:p-14">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-amber-500/10 blur-[100px]" />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p data-cta-el className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Passez à l'action
              </p>
              <h2 data-cta-el className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                Prêt à faire rimer écologie avec économies ?
              </h2>
              <p data-cta-el className="mt-5 max-w-md text-white/65">
                Obtenez votre devis personnalisé et gratuit en quelques
                minutes. Notre équipe vous recontacte sous 24h ouvrées.
              </p>

              <ul className="mt-8 flex flex-col gap-3">
                {PROMISES.map((p) => (
                  <li data-cta-el key={p} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    {p}
                  </li>
                ))}
              </ul>

              <a
                data-cta-el
                href="tel:0800717897"
                className="glass mt-8 inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <PhoneCall className="h-4 w-4" />
                </span>
                Numéro Vert — 0800 717 897
              </a>
            </div>

            <div data-cta-el className="glass rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="text-xl font-bold text-white">Demande envoyée !</h3>
                  <p className="max-w-xs text-sm text-white/60">
                    Merci, un conseiller Terra Nova vous recontacte sous 24h
                    ouvrées.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!projectType) {
                      setProjectTypeError(true)
                      return
                    }
                    setSubmitted(true)
                  }}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="nom" className="text-xs font-medium text-white/60">
                        Nom complet
                      </label>
                      <input
                        id="nom"
                        required
                        type="text"
                        placeholder="Jean Dupont"
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald-400/60"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="tel" className="text-xs font-medium text-white/60">
                        Téléphone
                      </label>
                      <input
                        id="tel"
                        required
                        type="tel"
                        placeholder="06 00 00 00 00"
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald-400/60"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-white/60">
                      Email
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      placeholder="jean.dupont@email.com"
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald-400/60"
                    />
                  </div>

                  <div>
                    <Select
                      label="Type de projet"
                      placeholder="Sélectionnez une prestation"
                      options={PROJECT_TYPES}
                      value={projectType}
                      error={projectTypeError}
                      onChange={(v) => {
                        setProjectType(v)
                        setProjectTypeError(false)
                      }}
                    />
                    {projectTypeError && (
                      <p className="mt-1.5 text-xs text-red-400">
                        Merci de sélectionner une prestation.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-sm font-bold uppercase tracking-wide text-black shadow-lg shadow-orange-500/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Recevoir mon devis gratuit
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
