import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Adresse publique du site, sans barre finale. Sur Vercel, la variable
 * VERCEL_PROJECT_PRODUCTION_URL donne le domaine de production : le jour où un
 * nom de domaine est branché, les liens canoniques, l'image de partage et le
 * sitemap suivent au déploiement suivant. SITE_URL permet de forcer une valeur.
 */
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://terra-nova-site-tau.vercel.app'
).replace(/\/+$/, '')

const PAGES = ['/', '/mentions-legales/', '/confidentialite/']

/** Remplace __SITE_URL__ dans les pages et génère sitemap.xml et robots.txt. */
const seo = (): Plugin => ({
  name: 'terra-nova-seo',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('__SITE_URL__', SITE_URL) },
  generateBundle() {
    const urls = PAGES.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    })
  },
})

const page = (path: string) => resolve(import.meta.dirname, path)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: {
    rolldownOptions: {
      input: {
        main: page('index.html'),
        mentions: page('mentions-legales/index.html'),
        confidentialite: page('confidentialite/index.html'),
        notFound: page('404.html'),
      },
    },
  },
})
