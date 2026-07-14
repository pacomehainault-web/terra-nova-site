import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import {
  Landmark,
  MapPin,
  Percent,
  ShieldCheck,
  TreePine,
  Truck,
  Users,
  Wallet,
  Wrench,
} from 'lucide-react'
import agencesImg from '../assets/agences.png'
import camionImg from '../assets/camion.jpg'

const AIDES = [
  { icon: Wallet, label: "Ma Prime Rénov'" },
  { icon: Landmark, label: "L'Eco-PTZ" },
  { icon: TreePine, label: 'Le chèque bois' },
  { icon: Percent, label: 'La TVA à taux réduit' },
]

const STATS = [
  { icon: Users, value: 50, suffix: '+', label: 'Collaborateurs' },
  { icon: Wrench, value: 5000, suffix: '+', label: 'Poses réalisées' },
]

export function TrustSection() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from('[data-bento-item]', {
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

      gsap.utils.toArray<HTMLElement>('[data-counter]').forEach((el) => {
        const target = Number(el.dataset.counter)
        const counter = { val: 0 }
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toLocaleString('fr-FR')
          },
        })
      })
    },
    { scope },
  )

  return (
    <section id="aides" ref={scope} className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Confiance & éligibilité
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Une entreprise certifiée, des aides simplifiées
        </h2>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-4">
        <div
          data-bento-item
          className="glass relative overflow-hidden rounded-3xl p-8 sm:col-span-2 sm:row-span-2 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h3 className="relative mt-6 text-2xl font-extrabold text-white sm:text-3xl">
            Certifiée RGE
          </h3>
          <p className="relative mt-4 max-w-md text-white/65">
            Terra Nova est une entreprise certifiée{' '}
            <span className="font-semibold text-white">
              RGE (Reconnu Garant de l'Environnement)
            </span>
            . Cette certification permet aux ménages de toucher des aides
            financières de l'État lors de la réalisation de travaux de
            rénovation.
          </p>
        </div>

        {STATS.map((stat) => (
          <div
            key={stat.label}
            data-bento-item
            className="glass flex flex-col justify-between rounded-3xl p-6 sm:col-span-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <stat.icon className="h-5 w-5" />
            </span>
            <div className="mt-6">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">
                <span data-counter={stat.value}>0</span>
                {stat.suffix}
              </p>
              <p className="mt-1 text-sm text-white/60">{stat.label}</p>
            </div>
          </div>
        ))}

        <div
          data-bento-item
          className="glass rounded-3xl p-6 sm:col-span-2 sm:row-span-1"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Aides financières mobilisables
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {AIDES.map((aide) => (
              <div
                key={aide.label}
                className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 text-sm font-medium text-white/85"
              >
                <aide.icon className="h-4 w-4 shrink-0 text-emerald-300" />
                {aide.label}
              </div>
            ))}
          </div>
        </div>

        <div
          data-bento-item
          className="group relative col-span-1 overflow-hidden rounded-3xl sm:col-span-2"
        >
          <img
            src={agencesImg}
            alt="Carte des agences Terra Nova"
            className="h-full max-h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 flex items-center gap-3 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-white">
                <span data-counter="3">0</span>
              </p>
              <p className="text-sm text-white/70">Agences de proximité</p>
            </div>
          </div>
        </div>

        <div
          data-bento-item
          className="group relative col-span-1 overflow-hidden rounded-3xl sm:col-span-2"
        >
          <img
            src={camionImg}
            alt="Techniciens Terra Nova sur le terrain"
            className="h-full max-h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 flex items-center gap-3 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
              <Truck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-bold text-white">Sur le terrain</p>
              <p className="text-sm text-white/70">
                Nos techniciens interviennent chez vous
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
