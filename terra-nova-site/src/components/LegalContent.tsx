import type { ReactNode } from 'react'
import { BRAND, LEGAL, LEGAL_PAGES, type LegalSection } from '../content'

/* Un seul texte légal, affiché dans la fenêtre du pied de page et sur les pages dédiées. */

const Sub = ({ level, children }: { level: 1 | 2; children: ReactNode }) => {
  const Tag = level === 1 ? 'h2' : 'h3'
  return <Tag className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-lime">{children}</Tag>
}

const a = 'font-medium text-white underline underline-offset-4'

export function LegalText({ section, level }: { section: LegalSection; level: 1 | 2 }) {
  const Title = level === 1 ? 'h1' : 'h2'
  const title = LEGAL_PAGES.find((page) => page.id === section)!.title
  return (
    <>
      <Title className={`display text-white ${level === 1 ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>{title}</Title>
      {section === 'mentions' ? <Mentions level={level} /> : <Confidentialite level={level} />}
    </>
  )
}

function Mentions({ level }: { level: 1 | 2 }) {
  return (
    <>
      <Sub level={level}>Éditeur du site</Sub>
      <p className="mt-3">
        Le site est édité par <strong className="text-white">{LEGAL.name}</strong>, {LEGAL.form}.
      </p>
      <ul className="mt-3 flex flex-col gap-1">
        <li>Siège social : {LEGAL.address}</li>
        <li>SIREN : {LEGAL.siren}</li>
        <li>SIRET du siège : {LEGAL.siret}</li>
        <li>Code APE : {LEGAL.ape}</li>
        <li>N° TVA intracommunautaire : {LEGAL.vat}</li>
        <li>
          Téléphone (numéro vert) :{' '}
          <a href={BRAND.phoneHref} className={a}>
            {BRAND.phoneLabel}
          </a>
        </li>
        <li>
          E-mail :{' '}
          <a href={`mailto:${BRAND.email}`} className={a}>
            {BRAND.email}
          </a>
        </li>
      </ul>

      <Sub level={level}>Hébergement</Sub>
      <p className="mt-3">Le site est hébergé par {LEGAL.host}.</p>

      <Sub level={level}>Propriété intellectuelle</Sub>
      <p className="mt-3">
        L'ensemble des contenus présents sur ce site (textes, images, logos, chartes graphiques) est la propriété
        exclusive de Terra Nova, sauf mention contraire, et ne peut être reproduit sans autorisation préalable.
      </p>

      <Sub level={level}>Liens hypertextes</Sub>
      <p className="mt-3">
        Terra Nova ne peut être tenue responsable des liens hypertextes présents sur le site pointant vers d'autres
        ressources présentes sur le réseau Internet.
      </p>

      <Sub level={level}>Litiges & droit applicable</Sub>
      <p className="mt-3">
        En cas de litige, une solution amiable pourra être recherchée avant toute action judiciaire, notamment auprès
        de la Commission Paritaire de Médiation de la Vente Directe (CPMVD) à Paris. Le présent site est soumis au
        droit français.
      </p>
    </>
  )
}

function Confidentialite({ level }: { level: 1 | 2 }) {
  return (
    <>
      <Sub level={level}>Données personnelles</Sub>
      <p className="mt-3">
        Le formulaire de devis n'enregistre rien sur ce site : il prépare un e-mail dans votre messagerie, que vous
        envoyez vous-même à Terra Nova.
      </p>
      <p className="mt-3">
        Conformément à la loi « Informatique et Libertés » et au Règlement Général sur la Protection des Données
        (RGPD), les informations ainsi transmises sont nécessaires au traitement de votre demande par Terra Nova. Elles
        ne sont ni cédées ni vendues à des tiers.
      </p>
      <p className="mt-3">
        Terra Nova a procédé à une déclaration auprès de la CNIL (n° 1749048). Vous disposez d'un droit d'accès, de
        rectification, d'opposition et de suppression de vos données, exerçable à tout moment par e-mail à{' '}
        <a href={`mailto:${BRAND.email}`} className={a}>
          {BRAND.email}
        </a>
        . Vous pouvez aussi adresser une réclamation à la CNIL, sur{' '}
        <a href="https://www.cnil.fr" target="_blank" rel="noreferrer" className={a}>
          cnil.fr
        </a>
        .
      </p>

      <Sub level={level}>Cookies</Sub>
      <p className="mt-3">
        Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Il garde seulement en mémoire, le
        temps de votre visite, que l'animation d'ouverture a déjà été jouée.
      </p>
    </>
  )
}
