import Lenis from 'lenis'

/**
 * Une seule boucle requestAnimationFrame pour toute la page : Lenis avance,
 * puis chaque section lit sa position et écrit ses styles directement.
 * Rien ne passe par l'état React pendant le défilement.
 */

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

type Frame = (time: number) => void
const subscribers = new Set<Frame>()
let lenis: Lenis | null = null

/** À lancer une fois au démarrage. Retourne la fonction d'arrêt. */
export function startScroll() {
  if (!prefersReducedMotion()) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 })
  }
  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    subscribers.forEach((fn) => fn(time))
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function onFrame(fn: Frame) {
  subscribers.add(fn)
  return () => {
    subscribers.delete(fn)
  }
}

/**
 * Appelle render(rect, vh) pour un élément, seulement quand il est à l'écran
 * et seulement quand sa position (ou la fenêtre) a changé.
 */
export function track(el: HTMLElement, render: (rect: DOMRect, vh: number, vw: number) => void) {
  let lastTop = NaN
  let lastW = 0
  let lastH = 0
  return onFrame(() => {
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    const vw = window.innerWidth
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return
    if (Math.abs(rect.top - lastTop) < 0.05 && vw === lastW && vh === lastH) return
    lastTop = rect.top
    lastW = vw
    lastH = vh
    render(rect, vh, vw)
  })
}

/** Progression 0→1 dans une section haute dont l'enfant est en position: sticky. */
export const pinProgress = (rect: DOMRect, vh: number) =>
  clamp(-rect.top / Math.max(1, rect.height - vh))

export function scrollToTarget(target: string | number) {
  const el = typeof target === 'number' ? target : document.querySelector<HTMLElement>(target)
  if (el == null) return
  if (lenis) lenis.scrollTo(el, { duration: 1.4 })
  else if (typeof el === 'number') window.scrollTo({ top: el })
  else el.scrollIntoView()
}

/** Va directement à une section, sans animation (arrivée par un lien /#section). */
export function jumpTo(hash: string) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return
  if (lenis) lenis.scrollTo(el, { immediate: true, force: true })
  else el.scrollIntoView()
}

/** Bloque le défilement de la page (menu mobile, fenêtre modale). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
