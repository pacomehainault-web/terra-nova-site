import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { ArrowRight, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react'
import heroImg from '../assets/hero-agence.webp'

export function Hero() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('[data-hero-badge]', { y: 16, opacity: 0, duration: 0.6 })
        .from(
          '[data-hero-line]',
          { y: '110%', opacity: 0, duration: 0.9, stagger: 0.12 },
          '-=0.3',
        )
        .from('[data-hero-sub]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from(
          '[data-hero-cta]',
          { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 },
          '-=0.45',
        )
        .from(
          '[data-hero-image]',
          { scale: 1.08, opacity: 0, duration: 1.2, ease: 'power2.out' },
          '-=0.9',
        )
        .from(
          '[data-hero-chip]',
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.12 },
          '-=0.5',
        )

      gsap.to('[data-hero-glow]', {
        y: 40,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope },
  )

  return (
    <section
      id="accueil"
      ref={scope}
      className="relative overflow-hidden px-4 pb-20 pt-6 sm:px-6 sm:pb-28 lg:pt-10"
    >
      <div
        data-hero-glow
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]"
      />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <div
            data-hero-badge
            className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Certifié RGE — Rénovation énergétique premium
          </div>

          <h1 className="max-w-2xl text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                Écologie rime enfin
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                data-hero-line
                className="block bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500 bg-clip-text text-transparent"
              >
                avec économies.
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-white/60 sm:text-xl"
          >
            Experts dans la rénovation, nous vous proposons des solutions
            d'économies d'énergies.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-start">
            <div data-hero-cta className="flex flex-col items-center gap-2 sm:items-start">
              <a
                href="#devis"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-7 py-4 text-sm font-bold uppercase tracking-wide text-black shadow-lg shadow-orange-500/30 transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Obtenir un devis gratuit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="flex items-center gap-1.5 text-xs font-medium text-white/45">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Sans engagement
              </p>
            </div>

            <a
              data-hero-cta
              href="tel:0800717897"
              className="glass inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                <PhoneCall className="h-4 w-4" />
              </span>
              Numéro Vert — 0800 717 897
            </a>
          </div>
        </div>

        <div className="relative">
          <div
            data-hero-image
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-black/60 sm:aspect-[5/6]"
          >
            <img
              src={heroImg}
              alt="Siège Terra Nova"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
          </div>

          <div
            data-hero-chip
            className="glass absolute -left-4 top-6 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl shadow-black/40 sm:-left-8"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-white">RGE Certifié</p>
              <p className="text-xs text-white/60">Aides de l'État éligibles</p>
            </div>
          </div>

          <div
            data-hero-chip
            className="glass absolute -bottom-6 right-4 rounded-2xl px-5 py-4 shadow-xl shadow-black/40 sm:right-8"
          >
            <p className="text-3xl font-extrabold text-white">3</p>
            <p className="text-xs text-white/60">Agences de proximité</p>
          </div>
        </div>
      </div>
    </section>
  )
}
