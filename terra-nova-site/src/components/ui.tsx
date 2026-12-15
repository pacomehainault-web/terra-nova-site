import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { clamp, easeOutCubic, onFrame, prefersReducedMotion, range, track } from '../lib/scroll'

/** Titre de section : libellé, titre avec son mot en italique, texte d'appui. */
export function SectionHead({
  eyebrow,
  start,
  accent,
  end,
  sub,
  id,
  className = '',
}: {
  eyebrow: string
  start: string
  accent: string
  end?: string
  sub?: string
  id?: string
  className?: string
}) {
  return (
    <div className={className}>
      <p data-reveal className="eyebrow">
        {eyebrow}
      </p>
      <h2 data-reveal style={{ '--i': 1 } as CSSProperties} id={id} className="display display-section mt-5">
        {start} <em className="serif">{accent}</em>
        {end}
      </h2>
      {sub && (
        <p
          data-reveal
          style={{ '--i': 2 } as CSSProperties}
          className="mt-6 max-w-md text-[1.0625rem] leading-relaxed opacity-65"
        >
          {sub}
        </p>
      )}
    </div>
  )
}

/**
 * Photo dans un cadre arrondi : l'image glisse doucement dans son cadre pendant
 * le défilement, et le cadre peut s'ouvrir légèrement en arrivant (grow).
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  grow = false,
  eager = false,
  width,
  height,
  children,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  grow?: boolean
  eager?: boolean
  width: number
  height: number
  children?: ReactNode
}) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const f = frame.current
    const i = img.current
    if (!f || !i || prefersReducedMotion()) return
    i.style.willChange = 'transform'
    return track(f, (rect, vh) => {
      // 0 quand le cadre entre par le bas, 1 quand il sort par le haut
      const p = clamp((vh - rect.top) / (vh + rect.height))
      i.style.transform = `translate3d(0, ${(0.5 - p) * 9}%, 0) scale(1.14)`
      if (grow) {
        const g = easeOutCubic(range(vh - rect.top, 0, vh * 0.7))
        f.style.transform = `scale(${0.93 + g * 0.07})`
      }
    })
  }, [grow])

  return (
    <div ref={frame} className={`relative overflow-hidden rounded-[28px] bg-ink-2 ${className}`}>
      <img
        ref={img}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  )
}

/** Un nombre qui se compte une fois, à sa première apparition. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const format = (n: number) => Math.round(n).toLocaleString('fr-FR')
    el.textContent = '0'
    let stop = () => {}
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        let start = 0
        stop = onFrame((time) => {
          if (!start) start = time
          const t = clamp((time - start) / 1600)
          el.textContent = format(easeOutCubic(t) * value)
          if (t === 1) stop()
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stop()
      el.textContent = format(value)
    }
  }, [value])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('fr-FR')}
    </span>
  )
}
