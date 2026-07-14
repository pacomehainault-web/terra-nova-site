import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { Quote, Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'S. SAULOUP',
    date: '10.05.2024',
    text: "Nous avons effectué l'isolation des combles, la pose d'une pompe à chaleur et d'un ballon thermodynamique, tout a été réalisé en 2 jours et demi. Nous sommes très satisfaits du travail et une très bonne équipe. Nous recommandons.",
  },
  {
    name: 'C. GILLES',
    date: '1 semaine',
    text: "Installation de ma pompe à chaleur, bon accompagnement de l'équipe commerciale ainsi que l'équipe technique dans le suivi de chantier. Cela répond à mes attentes. N'hésitez pas à les contacter.",
  },
  {
    name: 'T. POULAIN',
    date: '10.08.2024',
    text: "Équipe agréable et souriante. Une propreté irréprochable lors de l'installation et un accompagnement au projet de pompe à chaleur irréprochable. On est content de l'entreprise et de leurs bonnes volontés. On recommande.",
  },
  {
    name: 'C. SORIANO',
    date: '23.06.2024',
    text: 'Cette entreprise a un bon professionnalisme, très satisfait de leur prestation. Prêt à se déplacer en cas de petite panne. Bonne entreprise je recommande.',
  },
]

export function Testimonials() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from('[data-testimonial]', {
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
    <section id="temoignages" ref={scope} className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Ils nous font confiance
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          La satisfaction de nos clients, notre priorité
        </h2>
        <div className="mt-5 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            data-testimonial
            className="glass relative flex flex-col gap-5 rounded-3xl p-8"
          >
            <Quote className="h-8 w-8 text-emerald-500/40" />
            <p className="text-white/80 leading-relaxed">"{t.text}"</p>
            <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-xs text-white/50">{t.date}</p>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
