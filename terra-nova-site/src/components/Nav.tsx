import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Phone } from 'lucide-react'
import { BRAND, NAV } from '../content'
import { clamp, lockScroll, onFrame } from '../lib/scroll'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const progress = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = matchMedia('(min-width: 1024px)')
    const onWide = () => mq.matches && setOpen(false)
    // tant que le menu est ouvert, le clavier et les lecteurs d'écran restent dedans
    const behind = document.querySelectorAll<HTMLElement>('main, footer')
    behind.forEach((el) => (el.inert = true))
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
      behind.forEach((el) => (el.inert = false))
      lockScroll(false)
    }
  }, [open])

  // La rubrique en cours s'allume dans le menu
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Fil de lecture : avancement dans la page
  useEffect(() => {
    let last = -1
    return onFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? clamp(window.scrollY / max) : 0
      if (Math.abs(p - last) < 0.0005 || !progress.current) return
      last = p
      progress.current.style.transform = `scaleX(${p})`
    })
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className="enter-up relative z-10 mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 overflow-hidden rounded-full border border-white/10 bg-ink/90 pl-5 pr-2 backdrop-blur-xl sm:h-16 sm:pl-7 sm:pr-2.5"
        style={{ '--d': 100 } as CSSProperties}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-7 bottom-0 h-px">
          <span ref={progress} className="absolute inset-0 origin-left scale-x-0 bg-lime" />
        </span>

        <a href="#accueil" aria-label="Terra Nova — retour en haut de page" className="shrink-0 py-3">
          <img src={BRAND.logo} alt="Terra Nova" width={1536} height={239} className="h-[18px] w-auto sm:h-5" />
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {NAV.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 hover:text-white ${
                active === link.href ? 'text-white' : 'text-white/60'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-1/2 top-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-lime transition-[opacity,transform] duration-300 ${
                  active === link.href ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
              />
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={BRAND.phoneHref}
            className="hidden h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition-colors duration-200 hover:text-lime sm:flex"
          >
            <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
            <span className="tabular-nums">{BRAND.phoneLabel}</span>
          </a>
          <a
            href={BRAND.phoneHref}
            aria-label={`Appeler le numéro vert ${BRAND.phoneLabel}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-lime sm:hidden"
          >
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a href="#devis" className="btn btn-primary hidden !min-h-11 !px-5 !text-sm lg:inline-flex">
            Devis gratuit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 lg:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-300 ease-out ${open ? 'rotate-45' : '-translate-y-[3.5px]'}`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-300 ease-out ${open ? '-rotate-45' : 'translate-y-[3.5px]'}`}
            />
          </button>
        </div>
      </div>

      {/* Menu mobile : plein écran, liens à portée de pouce */}
      <div
        id="menu-mobile"
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 flex flex-col overflow-y-auto overscroll-contain bg-ink px-6 pb-8 pt-28 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
        <nav aria-label="Menu" className="relative flex flex-col">
          {NAV.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`display flex items-baseline justify-between border-b border-white/10 py-4 text-[2rem] transition-[opacity,transform] duration-500 ease-out ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              {link.label}
              <span className="readout text-white/60">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div className="relative mt-auto flex flex-col gap-3 pt-8">
          <a href="#devis" onClick={() => setOpen(false)} className="btn btn-primary w-full">
            Obtenir un devis gratuit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={BRAND.phoneHref} className="btn btn-ghost w-full">
            <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
            Numéro vert · <span className="tabular-nums">{BRAND.phoneLabel}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
