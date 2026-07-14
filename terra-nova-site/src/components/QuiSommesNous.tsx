import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { Leaf, MapPin, ShieldCheck, Users } from 'lucide-react'
import camionImg from '../assets/camion.jpg'

const POINTS = [
  {
    icon: ShieldCheck,
    title: 'Un savoir-faire certifié',
    text: "Nos techniciens sont formés et certifiés RGE sur chaque corps de métier : chauffage, isolation, menuiserie, solaire.",
  },
  {
    icon: Users,
    title: 'Une équipe à taille humaine',
    text: 'Plus de 50 collaborateurs engagés, du diagnostic jusqu\'au suivi après travaux, pour un accompagnement personnalisé.',
  },
  {
    icon: MapPin,
    title: 'Une présence de proximité',
    text: '3 agences (Rennes, Angers, Cholet) implantées dans le Grand Ouest pour intervenir rapidement, où que vous soyez.',
  },
]

export function QuiSommesNous() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from('[data-about-el]', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 75%',
        },
      })
    },
    { scope },
  )

  return (
    <section
      id="qui-sommes-nous"
      ref={scope}
      className="relative px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div
          data-about-el
          className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50"
        >
          <img
            src={camionImg}
            alt="Équipe Terra Nova sur le terrain"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="glass absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white">
            <Leaf className="h-3.5 w-3.5 text-emerald-300" />
            L'écologie rime enfin avec économies
          </div>
        </div>

        <div>
          <p data-about-el className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Qui sommes-nous ?
          </p>
          <h2 data-about-el className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Un acteur engagé de la rénovation énergétique
          </h2>
          <p data-about-el className="mt-5 max-w-lg text-white/65">
            Terra Nova accompagne les particuliers dans l'amélioration de la
            performance énergétique de leur logement : diagnostic, démarches
            administratives, réalisation des travaux et suivi après
            chantier. Une seule entreprise, tous les corps de métier.
          </p>

          <div className="mt-8 flex flex-col gap-5">
            {POINTS.map((p) => (
              <div data-about-el key={p.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
