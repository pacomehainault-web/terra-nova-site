import heroImg from './assets/hero-agence.webp'
import camionImg from './assets/camion.jpg'
import ventilationImg from './assets/ventilation.webp'
import isolationImg from './assets/isolation.webp'
import eauChaudeImg from './assets/eau-chaude.webp'
import solaireImg from './assets/solaire.webp'
import menuiserieImg from './assets/menuiserie.webp'
import toitureImg from './assets/toiture-facade.webp'
import logoImg from './assets/logo.webp'

/** Tous les textes du site. Modifier ici, nulle part ailleurs. */

export const BRAND = {
  name: 'Terra Nova',
  logo: logoImg,
  phoneLabel: '0800 717 897',
  phoneHref: 'tel:0800717897',
  email: 'info@terranova-france.fr',
}

/* Données légales publiques de l'entreprise, relevées sur l'Annuaire des
   Entreprises (recherche-entreprises.api.gouv.fr, SIREN 795 050 939). */
export const LEGAL = {
  name: 'TERRA NOVA',
  form: 'société par actions simplifiée (SAS)',
  address: '3 route de la Confluence, ZAC de Beuzon, 49000 Écouflant',
  siren: '795 050 939',
  siret: '795 050 939 00094',
  ape: '71.12B (ingénierie, études techniques)',
  vat: 'FR 41 795 050 939',
  host: 'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (vercel.com)',
}

export type LegalSection = 'mentions' | 'confidentialite'

export const LEGAL_PAGES: { id: LegalSection; title: string; href: string }[] = [
  { id: 'mentions', title: 'Mentions légales', href: '/mentions-legales/' },
  { id: 'confidentialite', title: 'Confidentialité & cookies', href: '/confidentialite/' },
]

export const NAV = [
  { label: 'Méthode', href: '#methode' },
  { label: 'Prestations', href: '#prestations' },
  { label: 'Qui sommes-nous', href: '#qui-sommes-nous' },
  { label: 'Aides', href: '#aides' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  eyebrow: 'Rénovation énergétique · Certifiée RGE',
  titleStart: 'Écologie rime enfin avec',
  titleAccent: 'économies',
  sub: "Experts dans la rénovation, nous vous proposons des solutions d'économies d'énergie : du diagnostic de votre maison jusqu'au suivi après travaux.",
  cta: 'Obtenir un devis gratuit',
  ctaNote: 'Gratuit et sans engagement',
  image: heroImg,
  imageAlt: "L'agence Terra Nova, bâtiment noir aux enseignes vertes",
  imageCaption: 'Notre agence — Grand Ouest',
}

export const STATS = [
  { value: 50, suffix: '+', label: 'collaborateurs engagés' },
  { value: 5000, suffix: '+', label: 'poses réalisées' },
  { value: 3, suffix: '', label: 'agences de proximité' },
]

export const METHODE = {
  eyebrow: 'Notre méthode',
  titleStart: "L'accompagnement de A à",
  titleAccent: 'Z',
  sub: "Un parcours clair, humain et sans mauvaise surprise, du premier diagnostic jusqu'au suivi après travaux.",
  steps: [
    {
      title: 'Diagnostic technique',
      text: 'Notre équipe réalise un diagnostic de votre maison afin de vous proposer des solutions de rénovation adaptées à vos besoins.',
    },
    {
      title: 'Démarches administratives',
      text: "Chez Terra Nova, on s'occupe de toutes les démarches administratives pour que vous puissiez toucher les aides financières le plus simplement possible.",
    },
    {
      title: 'Réalisation des travaux',
      text: 'Forts de leur expérience, nos techniciens répondent à vos besoins et à vos attentes lors de la réalisation des travaux à votre domicile.',
    },
    {
      title: 'Suivi après travaux',
      text: "À la suite de l'achèvement de vos travaux, nous venons effectuer une visite et restons disponibles pour toute demande.",
    },
  ],
}

export const PRESTATIONS = {
  eyebrow: 'Nos prestations',
  titleStart: 'Six métiers, une seule',
  titleAccent: 'ambition',
  sub: "De l'isolation à l'énergie solaire, chaque pôle d'expertise est pensé pour maximiser vos économies d'énergie.",
  cta: 'Demander un devis gratuit',
  items: [
    {
      label: 'Isolation',
      title: "L'enveloppe thermique qui change tout",
      text: 'Une maison bien isolée garde sa chaleur en hiver et sa fraîcheur en été. Nos équipes RGE traitent chaque paroi avec précision.',
      points: ['Combles', 'Murs intérieurs', "Isolation par l'extérieur"],
      image: isolationImg,
      alt: 'Technicien posant de la laine isolante entre des montants en bois',
    },
    {
      label: 'Toiture & Façade',
      title: 'Une protection totale, du faîtage aux fondations',
      text: 'Nous rénovons la couverture et les façades de votre maison pour une enveloppe durablement transformée.',
      points: ['Rénovation de couverture', "Isolation thermique par l'extérieur"],
      image: toitureImg,
      alt: 'Toiture rénovée vue de près',
    },
    {
      label: 'Menuiseries',
      title: "Des ouvertures qui isolent autant qu'elles subliment",
      text: 'Des fenêtres et des portes fabriquées sur mesure et posées par nos artisans.',
      points: ['Fenêtres double et triple vitrage', "Portes d'entrée isolantes", 'Fabrication sur mesure'],
      image: menuiserieImg,
      alt: "Porte d'entrée contemporaine dans une façade en pierre",
    },
    {
      label: 'Chauffage & Ventilation',
      title: 'Un confort thermique qui allège vos factures',
      text: 'Un chauffage plus économe et un air sain dans toute la maison, sans jamais sacrifier le confort.',
      points: ['Pompes à chaleur air/eau', 'Systèmes thermodynamiques', 'Ventilation double flux'],
      image: ventilationImg,
      alt: "Pose d'une grille de ventilation",
    },
    {
      label: 'Eau chaude sanitaire',
      title: "L'eau chaude à volonté, sans alourdir vos charges",
      text: 'Une eau chaude produite en toute autonomie, avec des équipements qui consomment moins.',
      points: ['Ballons thermodynamiques', 'Chauffe-eau solaires'],
      image: eauChaudeImg,
      alt: 'Ballon d’eau chaude intégré dans un placard',
    },
    {
      label: 'Énergie solaire',
      title: 'Produisez votre propre électricité verte',
      text: 'Des panneaux de dernière génération, dimensionnés pour votre toit et posés par nos experts certifiés.',
      points: ['Panneaux photovoltaïques', 'Étude et dimensionnement', 'Pose par nos équipes certifiées'],
      image: solaireImg,
      alt: 'Panneaux solaires sur une toiture en tuiles',
    },
  ],
}

/* Chiffres ADEME : répartition des déperditions de chaleur d'une maison
   non isolée construite avant 1974. À revérifier avant mise en ligne. */
export const CHALEUR = {
  eyebrow: 'Comprendre',
  titleStart: "Par où s'échappe la chaleur de votre",
  titleAccent: 'maison',
  titleEnd: ' ?',
  sub: "Dans une maison mal isolée, une grande partie du chauffage que vous payez part directement dehors. Voici par où.",
  figure: 'Fig. 01 — Maison non isolée',
  losses: [
    { zone: 'toiture', n: 1, value: '25 à 30 %', label: 'par le toit', x: 300, y: 185 },
    { zone: 'isolation', n: 2, value: '20 à 25 %', label: 'par les murs', x: 150, y: 365 },
    { zone: 'chauffage', n: 3, value: '20 à 25 %', label: "par l'air renouvelé et les fuites", x: 330, y: 62 },
    { zone: 'menuiseries', n: 4, value: '10 à 15 %', label: 'par les fenêtres', x: 543, y: 309 },
  ],
  note: "Répartition moyenne des déperditions d'une maison non isolée construite avant 1974. Source : ADEME.",
  conclusion: "Bonne nouvelle : chacune de ces fuites a sa solution, et c'est notre métier.",
  cta: 'Voir nos solutions',
}

export const MARQUEE = ['Isoler', 'Chauffer', 'Ventiler', 'Produire', 'Protéger']

export const AIDES = {
  eyebrow: 'Confiance & éligibilité',
  titleStart: 'Une entreprise certifiée, des aides',
  titleAccent: 'simplifiées',
  rgeTitle: 'Certifiée RGE',
  rgeText:
    "Terra Nova est une entreprise certifiée RGE (Reconnu Garant de l'Environnement). Cette certification permet aux ménages de toucher des aides financières de l'État lors de la réalisation de travaux de rénovation.",
  listTitle: 'Aides financières mobilisables',
  list: ["MaPrimeRénov'", "L'Éco-PTZ", 'Le chèque bois', 'La TVA à taux réduit'],
  note: 'Selon votre situation et vos travaux. Nous nous occupons de toutes les démarches administratives pour vous.',
}

export const ABOUT = {
  eyebrow: 'Qui sommes-nous ?',
  titleStart: 'Un acteur engagé de la rénovation',
  titleAccent: 'énergétique',
  text: "Terra Nova accompagne les particuliers dans l'amélioration de la performance énergétique de leur logement : diagnostic, démarches administratives, réalisation des travaux et suivi après chantier. Une seule entreprise, tous les corps de métier.",
  image: camionImg,
  imageAlt: 'Un véhicule Terra Nova en intervention devant une maison',
  imageCaption: 'Sur le terrain, chez vous',
  points: [
    {
      title: 'Un savoir-faire certifié',
      text: 'Nos techniciens sont formés et certifiés RGE sur chaque corps de métier : chauffage, isolation, menuiserie, solaire.',
    },
    {
      title: 'Une équipe à taille humaine',
      text: "Plus de 50 collaborateurs engagés, du diagnostic jusqu'au suivi après travaux, pour un accompagnement personnalisé.",
    },
    {
      title: 'Une présence de proximité',
      text: '3 agences implantées dans le Grand Ouest pour intervenir rapidement, où que vous soyez.',
    },
  ],
  agenciesTitle: 'Nos agences',
  agencies: [
    { city: 'Rennes', address: "Rue Roland Moreno, ZA de l'Écopole", zip: '35530 Noyal-sur-Vilaine', lat: 48.1033, lon: -1.5201 },
    { city: 'Angers', address: '3 route de la Confluence', zip: '49000 Écouflant', lat: 47.5041, lon: -0.5077 },
    { city: 'Cholet', address: '1 place des Valérianes', zip: '49300 Cholet', lat: 47.0472, lon: -0.8478 },
  ],
}

export const TESTIMONIALS = {
  eyebrow: 'Ils nous font confiance',
  titleStart: 'La satisfaction de nos clients, notre',
  titleAccent: 'priorité',
  items: [
    {
      name: 'S. Sauloup',
      text: "Nous avons effectué l'isolation des combles, la pose d'une pompe à chaleur et d'un ballon thermodynamique, tout a été réalisé en 2 jours et demi. Nous sommes très satisfaits du travail et une très bonne équipe. Nous recommandons.",
    },
    {
      name: 'C. Gilles',
      text: "Installation de ma pompe à chaleur, bon accompagnement de l'équipe commerciale ainsi que l'équipe technique dans le suivi de chantier. Cela répond à mes attentes. N'hésitez pas à les contacter.",
    },
    {
      name: 'T. Poulain',
      text: "Équipe agréable et souriante. Une propreté irréprochable lors de l'installation et un accompagnement au projet de pompe à chaleur irréprochable. On est content de l'entreprise et de leurs bonnes volontés. On recommande.",
    },
    {
      name: 'C. Soriano',
      text: 'Cette entreprise a un bon professionnalisme, très satisfait de leur prestation. Prêt à se déplacer en cas de petite panne. Bonne entreprise je recommande.',
    },
  ],
}

export const FAQ = {
  eyebrow: 'Questions fréquentes',
  titleStart: "Tout ce qu'il faut",
  titleAccent: 'savoir',
  items: [
    {
      q: "Qu'est-ce que la certification RGE ?",
      a: "RGE signifie « Reconnu Garant de l'Environnement ». Cette certification, délivrée par un organisme accrédité, atteste de la compétence de nos équipes pour les travaux de rénovation énergétique et conditionne l'accès aux aides financières de l'État.",
    },
    {
      q: 'Le devis est-il vraiment gratuit et sans engagement ?',
      a: 'Oui. Notre équipe réalise un diagnostic technique de votre logement et vous propose un devis détaillé, gratuit et sans aucun engagement de votre part.',
    },
    {
      q: 'Quelles aides financières puis-je obtenir ?',
      a: "Selon votre situation et vos travaux, vous pouvez être éligible à MaPrimeRénov', à l'Éco-PTZ, au chèque bois ou à la TVA à taux réduit. Nous nous occupons de toutes les démarches administratives pour vous.",
    },
    {
      q: "Quels sont les délais d'intervention ?",
      a: "Nos 3 agences de proximité (Rennes, Angers, Cholet) nous permettent d'intervenir rapidement. Le délai exact dépend de la nature des travaux et sera précisé lors de votre diagnostic.",
    },
    {
      q: 'Intervenez-vous partout en France ?',
      a: 'Terra Nova dispose de 3 agences dans le Grand Ouest (Rennes, Angers, Cholet) afin de garantir un service de proximité et un suivi de chantier réactif.',
    },
  ],
}

export const DEVIS = {
  eyebrow: "Passez à l'action",
  titleStart: 'Prêt à faire rimer écologie avec',
  titleAccent: 'économies',
  titleEnd: ' ?',
  sub: 'Trois questions, une minute. Notre équipe vous recontacte sous 24 h ouvrées.',
  promises: [
    'Devis gratuit et sans engagement',
    'Réponse sous 24 h ouvrées',
    'Certifiée RGE — aides mobilisées',
  ],
  projectTypes: PRESTATIONS.items.map((p) => p.label),
  submit: 'Envoyer ma demande',
}

export const FOOTER = {
  baseline: "Experts dans la rénovation, nous vous proposons des solutions d'économies d'énergie.",
  /* jour : 0 = dimanche … 6 = samedi ; horaires en minutes depuis minuit */
  hours: [
    { day: 'Lundi', days: [1], open: 495, close: 1095 },
    { day: 'Mardi', days: [2], open: 495, close: 1035 },
    { day: 'Mercredi', days: [3], open: 510, close: 1110 },
    { day: 'Jeudi', days: [4], open: 495, close: 1095 },
    { day: 'Vendredi', days: [5], open: 540, close: 960 },
    { day: 'Samedi – Dimanche', days: [6, 0], open: null, close: null },
  ] as { day: string; days: number[]; open: number | null; close: number | null }[],
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100063722662940' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/terra-novaouest/' },
    { label: 'Instagram', href: 'https://www.instagram.com/terranova_france' },
  ],
}

const hm = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`
export const formatHours = (row: { open: number | null; close: number | null }) =>
  row.open == null || row.close == null ? 'Fermé' : `${hm(row.open)} – ${hm(row.close)}`
