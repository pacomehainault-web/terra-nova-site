import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { ChevronDown } from 'lucide-react'

const QUESTIONS = [
  {
    q: "Qu'est-ce que la certification RGE ?",
    a: "RGE signifie « Reconnu Garant de l'Environnement ». Cette certification, délivrée par un organisme accrédité, atteste de la compétence de nos équipes pour les travaux de rénovation énergétique et conditionne l'accès aux aides financières de l'État.",
  },
  {
    q: 'Le devis est-il vraiment gratuit et sans engagement ?',
    a: "Oui. Notre équipe réalise un diagnostic technique de votre logement et vous propose un devis détaillé, gratuit et sans aucun engagement de votre part.",
  },
  {
    q: 'Quelles aides financières puis-je obtenir ?',
    a: "Selon votre situation et vos travaux, vous pouvez être éligible à Ma Prime Rénov', à l'Eco-PTZ, au chèque bois ou à la TVA à taux réduit. Nous nous occupons de toutes les démarches administratives pour vous.",
  },
  {
    q: "Quels sont les délais d'intervention ?",
    a: 'Nos 3 agences de proximité (Rennes, Angers, Cholet) nous permettent d\'intervenir rapidement. Le délai exact dépend de la nature des travaux et sera précisé lors de votre diagnostic.',
  },
  {
    q: 'Intervenez-vous partout en France ?',
    a: "Terra Nova dispose de 3 agences dans le Grand Ouest (Rennes, Angers, Cholet) afin de garantir un service de proximité et un suivi de chantier réactif.",
  },
]

export function Faq() {
  const scope = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  useGSAP(
    () => {
      gsap.from('[data-faq-item]', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 75%',
        },
      })
    },
    { scope },
  )

  return (
    <section id="faq" ref={scope} className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Questions fréquentes
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Tout ce qu'il faut savoir
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {QUESTIONS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={item.q}
                data-faq-item
                className="glass overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-white">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
