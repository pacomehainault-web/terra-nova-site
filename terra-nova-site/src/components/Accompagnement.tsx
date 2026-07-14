import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { ClipboardCheck, FileCheck2, HardHat, Search } from 'lucide-react'

const STEPS = [
  {
    icon: Search,
    number: '01',
    title: 'Diagnostic technique',
    description:
      "Notre équipe réalise un diagnostic de votre maison afin de vous proposer des solutions de rénovation adaptées à vos besoins.",
  },
  {
    icon: FileCheck2,
    number: '02',
    title: 'Démarches administratives',
    description:
      "Chez Terra Nova, on s'occupe de toutes les démarches administratives pour que vous puissiez toucher les aides financières le plus simplement possible.",
  },
  {
    icon: HardHat,
    number: '03',
    title: 'Réalisation des travaux',
    description:
      "Forts de leurs expériences nos techniciens répondent à vos besoins et vos attentes lors de la réalisation des travaux à votre domicile.",
  },
  {
    icon: ClipboardCheck,
    number: '04',
    title: 'Suivi après travaux',
    description:
      "À la suite de l'achèvement de vos travaux nous venons effectuer une visite et restons disponibles pour toutes demandes.",
  },
]

export function Accompagnement() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from('[data-step-card]', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 75%',
        },
      })

      gsap.fromTo(
        '[data-progress-line]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      )
      ScrollTrigger.refresh()
    },
    { scope },
  )

  return (
    <section id="accompagnement" ref={scope} className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Notre méthode
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            L'accompagnement de A à Z
          </h2>
          <p className="mt-4 text-balance text-white/60">
            Un parcours clair, humain et sans mauvaise surprise, du premier
            diagnostic jusqu'au suivi après travaux.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/10 lg:block" />
          <div
            data-progress-line
            className="absolute left-0 top-8 hidden h-px w-full origin-left bg-gradient-to-r from-emerald-400 to-amber-400 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step) => (
              <div
                key={step.number}
                data-step-card
                className="glass group relative flex flex-col gap-5 rounded-3xl p-7 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300 transition-colors group-hover:bg-emerald-500/25">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-3xl text-white/15">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
