import { createRoot } from 'react-dom/client'
import './index.css'
import { LegalPage } from './components/LegalPage'
import type { LegalSection } from './content'

/* Point d'entrée des pages /mentions-legales/ et /confidentialite/. */
const root = document.getElementById('root')!

createRoot(root).render(<LegalPage section={root.dataset.section as LegalSection} />)
