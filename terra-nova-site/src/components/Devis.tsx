import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy, Phone } from 'lucide-react'
import { BRAND, DEVIS } from '../content'

/**
 * Demande de devis en trois étapes. Le site n'a pas de serveur : l'envoi
 * prépare un e-mail pré-rempli dans la messagerie du visiteur. Pour un envoi
 * direct, remplacer le contenu de `send` par un appel à un service de formulaire.
 */
function compose(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const projects = data.getAll('projet').join(', ')
  const subject = `Demande de devis — ${projects}`
  const body = [
    'Bonjour,',
    '',
    'Je souhaite recevoir un devis gratuit.',
    '',
    `Travaux envisagés : ${projects}`,
    `Logement : ${get('logement')}`,
    `Code postal : ${get('cp')}`,
    '',
    `Nom : ${get('nom')}`,
    `Téléphone : ${get('tel')}`,
    `E-mail : ${get('email')}`,
    ...(get('message') ? ['', `Précisions : ${get('message')}`] : []),
  ].join('\n')
  return { subject, body }
}

function send({ subject, body }: { subject: string; body: string }) {
  window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const STEPS = ['Vos travaux', 'Votre logement', 'Vos coordonnées']
const HOUSING = ['Maison', 'Appartement']
const chip =
  'flex min-h-[3.25rem] min-w-0 cursor-pointer items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.03] px-3.5 text-[0.9375rem] font-medium text-white/80 transition-colors duration-200 hover:border-white/30 has-[:checked]:border-lime has-[:checked]:bg-lime/10 has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime'
const tick =
  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 text-transparent transition-colors duration-200 [label:has(:checked)_&]:border-lime [label:has(:checked)_&]:bg-lime [label:has(:checked)_&]:text-ink'

export function Devis() {
  const form = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')
  const [copy, setCopy] = useState<'' | 'ok' | 'ko'>('')
  const panel = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  // À chaque changement d'étape, le clavier et les lecteurs d'écran suivent
  useEffect(() => {
    if (!moved.current) return
    panel.current?.querySelector<HTMLElement>('[data-panel]:not([hidden])')?.focus()
  }, [step, sent])

  const goTo = (next: number) => {
    moved.current = true
    setError('')
    setStep(next)
  }

  /** Vérifie l'étape en cours avant d'avancer. */
  const stepIsValid = () => {
    const f = form.current
    if (!f) return false
    const data = new FormData(f)
    if (step === 0 && data.getAll('projet').length === 0) {
      setError('Sélectionnez au moins un type de travaux.')
      return false
    }
    if (step === 1) {
      if (!data.get('logement')) {
        setError('Indiquez votre type de logement.')
        return false
      }
      const cp = f.elements.namedItem('cp') as HTMLInputElement
      if (!cp.reportValidity()) return false
    }
    setError('')
    return true
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (step < 2) {
      if (stepIsValid()) goTo(step + 1)
      return
    }
    const message = compose(new FormData(e.currentTarget))
    moved.current = true
    setCopy('')
    setSent(message.body)
    send(message)
  }

  const copyRequest = () => {
    const done = () => setCopy('ok')
    const failed = () => setCopy('ko')
    if (navigator.clipboard) navigator.clipboard.writeText(sent).then(done, failed)
    else failed()
  }

  return (
    <section id="devis" aria-labelledby="devis-titre" className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto grid max-w-[100rem] gap-12 overflow-hidden rounded-[28px] bg-ink px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:rounded-[40px] lg:px-20 lg:py-28">
        <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative min-w-0">
          <p data-reveal className="eyebrow">
            {DEVIS.eyebrow}
          </p>
          <h2 data-reveal style={{ '--i': 1 } as CSSProperties} id="devis-titre" className="display display-section mt-5">
            {DEVIS.titleStart} <em className="serif">{DEVIS.titleAccent}</em>
            {DEVIS.titleEnd}
          </h2>
          <p data-reveal style={{ '--i': 2 } as CSSProperties} className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-white/65">
            {DEVIS.sub}
          </p>

          <ul className="mt-10">
            {DEVIS.promises.map((promise, i) => (
              <li
                key={promise}
                data-reveal
                style={{ '--i': i } as CSSProperties}
                className="flex items-center gap-4 border-t border-white/12 py-4 text-[0.9375rem] font-medium text-white/85 last:border-b"
              >
                <Check className="h-4 w-4 shrink-0 text-lime" strokeWidth={2.5} aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>

          <a data-reveal href={BRAND.phoneHref} className="group mt-10 inline-flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-lime transition-colors duration-200 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="readout block text-white/50">Numéro vert · appel gratuit</span>
              <span className="display mt-1 block text-3xl tabular-nums">{BRAND.phoneLabel}</span>
            </span>
          </a>
        </div>

        <div ref={panel} data-reveal className="relative min-w-0 rounded-[28px] border border-white/8 bg-ink-2 p-6 sm:p-9 lg:self-start">
          {sent && (
            <div data-panel tabIndex={-1} role="status" className="step-in flex min-h-[26rem] flex-col items-start justify-center outline-none">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink">
                <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <h3 className="display mt-8 text-3xl sm:text-4xl">Votre <span className="whitespace-nowrap">e-mail</span> est prêt.</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-white/70">
                Votre messagerie s'ouvre avec votre demande déjà rédigée : il ne reste qu'à appuyer sur
                « Envoyer ».
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
                Rien ne s'est ouvert ? Copiez votre demande et envoyez-la à{' '}
                <a href={`mailto:${BRAND.email}`} className="font-semibold text-white underline underline-offset-4">
                  {BRAND.email}
                </a>
                , ou appelez le{' '}
                <a href={BRAND.phoneHref} className="whitespace-nowrap font-semibold text-white underline underline-offset-4">
                  {BRAND.phoneLabel}
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <button type="button" onClick={copyRequest} className="btn btn-primary">
                  {copy === 'ok' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copy === 'ok' ? 'Demande copiée' : 'Copier ma demande'}
                </button>
                <button type="button" onClick={() => setSent('')} className="btn btn-ghost">
                  Modifier ma demande
                </button>
              </div>
              {copy === 'ko' && (
                <div className="mt-6 w-full">
                  <p className="text-sm text-white/60">La copie automatique est bloquée. Voici le texte à copier :</p>
                  <pre className="mt-3 select-all whitespace-pre-wrap rounded-2xl border border-white/12 p-4 font-sans text-sm leading-relaxed text-white/80">
                    {sent}
                  </pre>
                </div>
              )}
            </div>
          )}
          {/* Le formulaire reste en place pendant la confirmation : « Modifier » retrouve tout. */}
          <form ref={form} hidden={!!sent} onSubmit={onSubmit} noValidate={step < 2}>
            {/* Avancement */}
            <ol className="flex gap-2" aria-label="Étapes du devis">
              {STEPS.map((label, i) => (
                <li key={label} className="flex-1" aria-current={i === step ? 'step' : undefined}>
                  <span className="relative block h-px bg-white/12">
                    <span
                      className={`absolute inset-0 origin-left bg-lime transition-transform duration-500 ease-out ${i <= step ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </span>
                  <span className={`readout mt-3 block transition-colors duration-300 ${i === step ? 'text-white' : 'text-white/60'}`}>
                    0{i + 1}
                    <span className="hidden sm:inline"> {label}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 min-h-[21rem]">
              <fieldset data-panel tabIndex={-1} hidden={step !== 0} className={`min-w-0 outline-none ${step === 0 ? 'step-in' : ''}`}>
                <legend className="display text-2xl sm:text-3xl">Quels travaux envisagez-vous ?</legend>
                <p className="mt-2 text-sm text-white/50">Plusieurs choix possibles.</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {DEVIS.projectTypes.map((type) => (
                    <label key={type} className={chip}>
                      <input type="checkbox" name="projet" value={type} className="sr-only" onChange={() => setError('')} />
                      <span className={tick} aria-hidden="true">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {type}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset data-panel tabIndex={-1} hidden={step !== 1} className={`min-w-0 outline-none ${step === 1 ? 'step-in' : ''}`}>
                <legend className="display text-2xl sm:text-3xl">Parlez-nous de votre logement.</legend>
                <p className="mt-2 text-sm text-white/50">Pour vous orienter vers la bonne agence.</p>
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {HOUSING.map((type) => (
                    <label key={type} className={chip}>
                      <input type="radio" name="logement" value={type} className="sr-only" onChange={() => setError('')} />
                      <span className={tick} aria-hidden="true">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {type}
                    </label>
                  ))}
                </div>
                <Field label="Code postal" htmlFor="cp" className="mt-5">
                  <input
                    id="cp"
                    name="cp"
                    required
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    title="Code postal à 5 chiffres"
                    placeholder="35000"
                    className="field"
                  />
                </Field>
              </fieldset>

              <fieldset data-panel tabIndex={-1} hidden={step !== 2} className={`grid min-w-0 grid-cols-1 gap-4 outline-none sm:grid-cols-2 ${step === 2 ? 'step-in' : ''}`}>
                <legend className="display mb-6 text-2xl sm:text-3xl">Où pouvons-nous vous joindre ?</legend>
                <Field label="Nom complet" htmlFor="nom">
                  <input id="nom" name="nom" required autoComplete="name" placeholder="Jean Dupont" className="field" />
                </Field>
                <Field label="Téléphone" htmlFor="tel">
                  <input
                    id="tel"
                    name="tel"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[+0-9 .\(\)\-]{10,20}"
                    title="Numéro de téléphone, par exemple 02 41 00 00 00"
                    placeholder="06 00 00 00 00"
                    className="field"
                  />
                </Field>
                <Field label="E-mail" htmlFor="email" className="sm:col-span-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jean.dupont@email.com"
                    className="field"
                  />
                </Field>
                <Field label="Précisions (facultatif)" htmlFor="message" className="sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    placeholder="Surface, type de chauffage actuel, délai souhaité…"
                    className="field resize-none"
                  />
                </Field>
              </fieldset>
            </div>

            <p role="alert" className="mt-3 min-h-5 text-sm text-lime">
              {error}
            </p>

            <div className="mt-3 flex gap-2.5">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  aria-label="Étape précédente"
                  className="btn btn-ghost aspect-square shrink-0 !px-0"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button type="submit" className="btn btn-primary min-w-0 flex-1 leading-tight max-sm:!whitespace-normal max-sm:!px-4">
                {step < 2 ? 'Continuer' : DEVIS.submit}
                <ArrowRight className={`arrow h-4 w-4 shrink-0 ${step === 2 ? 'max-sm:hidden' : ''}`} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-white/60">
              Vos informations servent uniquement à traiter votre demande.{' '}
              <a href="/confidentialite/" target="_blank" className="whitespace-nowrap underline underline-offset-4 hover:text-white">
                En savoir plus
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-[0.8125rem] font-medium text-white/60">
        {label}
      </label>
      {children}
    </div>
  )
}
