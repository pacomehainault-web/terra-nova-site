import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import ventilationImg from '../assets/ventilation.webp'
import isolationImg from '../assets/isolation.webp'
import eauChaudeImg from '../assets/eau-chaude.webp'
import solaireImg from '../assets/solaire.webp'
import menuiserieImg from '../assets/menuiserie.webp'
import toitureImg from '../assets/toiture-facade.webp'
import heroAgenceImg from '../assets/hero-agence.webp'
import camionImg from '../assets/camion.jpg'

type Category = {
  id: string
  label: string
  title: string
  description: string
  image: string
}

const CATEGORIES: Category[] = [
  {
    id: 'chauffage',
    label: 'Chauffage & Ventilation',
    title: 'Un confort thermique qui divise vos factures',
    description:
      "Pompes à chaleur air/eau, systèmes thermodynamiques et ventilation double flux, sans jamais sacrifier le confort.",
    image: ventilationImg,
  },
  {
    id: 'isolation',
    label: 'Isolation',
    title: "L'enveloppe thermique qui change tout",
    description:
      "Combles, murs intérieurs et isolation par l'extérieur, traités avec une précision millimétrée par nos équipes RGE.",
    image: isolationImg,
  },
  {
    id: 'eau-chaude',
    label: 'Eau Chaude Sanitaire',
    title: "L'eau chaude à volonté, sans exploser vos charges",
    description:
      "Ballons thermodynamiques et chauffe-eau solaires, pour une eau chaude produite en toute autonomie.",
    image: eauChaudeImg,
  },
  {
    id: 'solaire',
    label: 'Énergie Solaire',
    title: 'Produisez votre propre électricité verte',
    description:
      "Panneaux photovoltaïques de dernière génération, dimensionnés et posés par nos experts certifiés.",
    image: solaireImg,
  },
  {
    id: 'menuiserie',
    label: 'Menuiseries Premium',
    title: "Des ouvertures qui isolent autant qu'elles subliment",
    description:
      "Fenêtres double et triple vitrage, portes d'entrée isolantes, sur-mesure et posées par nos artisans.",
    image: menuiserieImg,
  },
  {
    id: 'toiture',
    label: 'Toiture & Façade',
    title: 'Une protection totale, du faîtage aux fondations',
    description:
      "Rénovation de couverture et isolation thermique par l'extérieur, pour une enveloppe durablement transformée.",
    image: toitureImg,
  },
]

type CardProps = Category & {
  index: number
  total: number
  progress: MotionValue<number>
}

function Card({
  index,
  total,
  title,
  label,
  description,
  image,
  progress,
}: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const range: [number, number] = [index / total, 1]
  const scale = useTransform(progress, range, [1, targetScale])

  const secondaryTop = index % 2 === 0 ? heroAgenceImg : camionImg
  const secondaryBottom = index % 2 === 0 ? camionImg : heroAgenceImg

  return (
    <div className="sticky top-20 h-[78vh] sm:h-[80vh] md:top-24 md:h-[82vh]">
      <motion.div
        style={{ scale, top: `${index * 18}px` }}
        className="relative mx-auto flex h-[64vh] max-w-6xl origin-top flex-col overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 shadow-2xl shadow-black/50 sm:h-[66vh] sm:rounded-[50px] sm:p-6 md:h-[68vh] md:rounded-[60px] md:p-8"
      >
        <div className="flex shrink-0 items-start justify-between gap-3">
          <div className="flex items-baseline gap-2.5 sm:gap-5">
            <span className="font-serif text-3xl leading-none text-white/10 sm:text-6xl md:text-8xl">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-emerald-400 sm:text-xs sm:tracking-[0.3em]">
                {label}
              </p>
              <h3 className="mt-1 max-w-[13rem] text-base font-bold leading-tight text-white sm:max-w-sm sm:text-2xl md:max-w-md md:text-3xl">
                {title}
              </h3>
              <p className="mt-2 hidden max-w-sm text-sm text-white/50 lg:block">
                {description}
              </p>
            </div>
          </div>

          <a
            href="#devis"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black sm:px-6 sm:py-3 sm:text-xs"
          >
            <span className="hidden sm:inline">Découvrir</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </a>
        </div>

        <div className="mt-3 flex min-h-0 flex-1 gap-2.5 sm:mt-6 sm:gap-4 md:gap-5">
          <div className="flex min-h-0 w-[40%] flex-col gap-2.5 sm:gap-4 md:gap-5">
            <div className="min-h-0 flex-[2] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img
                src={secondaryTop}
                alt="Terra Nova"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-h-0 flex-[3] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img
                src={secondaryBottom}
                alt="Terra Nova"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="min-h-0 w-[60%] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function StackedCards() {
  const container = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="prestations" ref={container} className="relative px-4 pb-24 pt-24 sm:px-6 lg:pt-32">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Nos prestations
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Six métiers, une seule ambition
        </h2>
        <p className="mt-4 text-balance text-white/60">
          De l'isolation à l'énergie solaire, chaque pôle d'expertise est
          pensé pour maximiser vos économies d'énergie.
        </p>
      </div>

      {CATEGORIES.map((cat, i) => (
        <Card
          key={cat.id}
          index={i}
          total={CATEGORIES.length}
          progress={scrollYProgress}
          {...cat}
        />
      ))}
    </section>
  )
}
