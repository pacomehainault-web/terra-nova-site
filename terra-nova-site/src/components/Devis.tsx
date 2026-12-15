import { useState, type CSSProperties, type FormEvent } from 'react'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { BRAND, DEVIS } from '../content'

/**
 * Demande de devis. Le site n'a pas de serveur : l'envoi prépare un e-mail
 * pré-rempli dans la messagerie du visiteur. Pour un envoi direct, remplacer
 * le contenu de `send` par un appel à un service de formulaire.
 */
function send(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim()
  const subject = `Demande de devis — ${get('projet')}`
  const body = [
    'Bonjour,',
    '',
    'Je souhaite recevoir un devis gratuit.',
    '',
    `Nom : ${get('nom')}`,
    `Téléphone : ${get('tel')}`,
    `E-mail : ${get('email')}`,
    `Code postal : ${get('cp')}`,
    `Projet : ${get('projet')}`,
    get('message') && `\nPrécisions : ${get('message')}`,
  ]
    .filter((line) => line !== '')
    .join('\n')
  window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function Devis() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    send(new FormData(e.currentTarget))
    setSent(true)
  }

  return (
    <section id="devis" aria-labelledby="devis-titre" className="bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto grid max-w-[100rem] gap-12 rounded-[28px] bg-ink px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:rounded-[40px] lg:px-20 lg:py-28">
        <div>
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
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/50">
                Numéro vert · appel gratuit
              </span>
              <span className="display mt-1 block text-3xl tabular-nums">{BRAND.phoneLabel}</span>
            </span>
          </a>
        </div>

        <div data-reveal className="rounded-[28px] bg-ink-2 p-6 sm:p-9 lg:self-start">
          {sent ? (
            <div role="status" className="flex min-h-[26rem] flex-col items-start justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink">
                <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <h3 className="display mt-8 text-3xl sm:text-4xl">Votre e-mail est prêt.</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-white/65">
                Votre messagerie vient de s'ouvrir avec votre demande déjà rédigée : il ne reste qu'à
                appuyer sur « Envoyer ».
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
                Rien ne s'est ouvert ? Écrivez-nous à{' '}
                <a href={`mailto:${BRAND.email}`} className="font-semibold text-white underline underline-offset-4">
                  {BRAND.email}
                </a>{' '}
                ou appelez le{' '}
                <a href={BRAND.phoneHref} className="whitespace-nowrap font-semibold text-white underline underline-offset-4">
                  {BRAND.phoneLabel}
                </a>
                .
              </p>
              <button type="button" onClick={() => setSent(false)} className="btn btn-ghost mt-8">
                Modifier ma demande
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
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
                  placeholder="06 00 00 00 00"
                  className="field"
                />
              </Field>
              <Field label="E-mail" htmlFor="email">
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
              <Field label="Code postal" htmlFor="cp">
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
              <Field label="Type de projet" htmlFor="projet" className="sm:col-span-2">
                <select id="projet" name="projet" required defaultValue="" className="field">
                  <option value="" disabled>
                    Sélectionnez une prestation
                  </option>
                  {DEVIS.projectTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </Field>
              <Field label="Précisions (facultatif)" htmlFor="message" className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Surface, type de chauffage actuel, délai souhaité…"
                  className="field resize-none"
                />
              </Field>
              <div className="mt-2 sm:col-span-2">
                <button type="submit" className="btn btn-primary w-full">
                  {DEVIS.submit}
                  <ArrowRight className="arrow h-4 w-4" aria-hidden="true" />
                </button>
                <p className="mt-4 text-center text-xs leading-relaxed text-white/45">
                  Vos informations servent uniquement à traiter votre demande.
                </p>
              </div>
            </form>
          )}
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
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={htmlFor} className="text-[0.8125rem] font-medium text-white/60">
        {label}
      </label>
      {children}
    </div>
  )
}
