# Terra Nova — site vitrine

Site de Terra Nova (rénovation énergétique certifiée RGE — Rennes, Angers, Cholet).

- **Stack** : Vite, React 19, TypeScript, Tailwind CSS v4, Lenis (défilement adouci).
- **Textes** : tout le contenu est dans `src/content.ts`.
- **Couleurs et typographies** : bloc `@theme` en tête de `src/index.css`.
- **Animations** : une seule boucle `requestAnimationFrame` (`src/lib/scroll.ts`) ; les apparitions sont gérées par `data-reveal` (`src/lib/reveal.ts`). Tout respecte `prefers-reduced-motion`.

```bash
npm install
npm run dev     # développement
npm run build   # production (dossier dist/)
```

## À savoir

Le formulaire de devis n'a pas de serveur : il prépare un e-mail pré-rempli à
destination de `info@terranova-france.fr`. Pour un envoi direct, branchez
`src/components/Devis.tsx` sur un service de formulaire ou une API.

Les mentions légales et la confidentialité ont chacune leur page
(`/mentions-legales/`, `/confidentialite/`) ; le texte est dans
`src/components/LegalContent.tsx` et les données de l'entreprise dans `LEGAL`
(`src/content.ts`).

Les liens canoniques, l'image de partage et `sitemap.xml` utilisent le domaine
de production fourni par Vercel. Pour forcer une autre adresse :
`SITE_URL=https://www.exemple.fr npm run build`.
