import type { CSSProperties, ReactNode } from 'react'

/**
 * La maison type, dessinée comme un plan d'architecte. Chaque poste de travaux
 * est un groupe (zone) qui s'allume quand son étape est active.
 * Coordonnées dans un repère 800 × 560.
 */

const zigzag = (x0: number, y0: number, x1: number, y1: number, step: number, amp: number) => {
  const horizontal = y0 === y1
  const len = horizontal ? x1 - x0 : y1 - y0
  const n = Math.round(len / step)
  let d = `M${x0} ${y0}`
  for (let i = 1; i <= n; i++) {
    const t = (len * i) / n
    const off = i % 2 ? amp : 0
    d += horizontal ? ` L${x0 + t} ${y0 + off}` : ` L${x0 + off} ${y0 + t}`
  }
  return d
}

/** Flèche ondulée : la chaleur qui s'échappe. */
const wave = (x: number, y: number, dx: number, dy: number) => {
  // direction unitaire (dx, dy), quatre demi-ondes de 14 px
  const nx = -dy
  const ny = dx
  let d = `M${x} ${y}`
  for (let i = 0; i < 4; i++) {
    const s = i % 2 ? -1 : 1
    const cx = x + dx * (i * 14 + 7) + nx * 7 * s
    const cy = y + dy * (i * 14 + 7) + ny * 7 * s
    d += ` Q${cx} ${cy} ${x + dx * (i + 1) * 14} ${y + dy * (i + 1) * 14}`
  }
  const ex = x + dx * 56
  const ey = y + dy * 56
  const tx = x + dx * 66
  const ty = y + dy * 66
  return `${d} L${tx} ${ty} M${tx - dx * 8 + nx * 5} ${ty - dy * 8 + ny * 5} L${tx} ${ty} L${tx - dx * 8 - nx * 5} ${ty - dy * 8 - ny * 5} M${ex} ${ey}`
}

function Zone({ id, active, children }: { id: string; active: string[]; children: ReactNode }) {
  return (
    <g data-zone={id} className={active.includes(id) ? 'on' : undefined}>
      {children}
    </g>
  )
}

const o = (n: number) => ({ '--o': n }) as CSSProperties
const PANELS = [0, 1].flatMap((row) => [0, 1, 2, 3].map((col) => ({ x: 412 + col * 39, y: 146 + row * 40 })))
const WINDOWS = [
  { x: 228, y: 282, w: 58, h: 54 },
  { x: 371, y: 282, w: 58, h: 54 },
  { x: 514, y: 282, w: 58, h: 54 },
  { x: 228, y: 384, w: 58, h: 58 },
]

export function House({
  active,
  markers = [],
  className = '',
}: {
  active: string[]
  markers?: { n: number; x: number; y: number }[]
  className?: string
}) {
  return (
    <svg
      viewBox="96 34 692 504"
      className={`house ${className}`}
      data-reveal="draw"
      role="img"
      aria-label="Schéma d'une maison : la chaleur s'échappe par le toit, les murs, les fenêtres et l'air renouvelé."
    >
      {/* Repères du plan */}
      <g className="decor">
        <path className="ln" pathLength={1} d="M24 470H776" />
        {Array.from({ length: 30 }).map((_, i) => (
          <path key={i} className="ln thin" pathLength={1} d={`M${40 + i * 25} 470l-9 12`} />
        ))}
        <path className="ln thin" pathLength={1} d="M190 516H610M190 508v16M610 508v16M400 508v16" />
        <path className="ln thin" pathLength={1} d="M118 250V470M110 250h16M110 470h16M110 360h16" />
        {[
          [60, 60],
          [740, 60],
          [60, 400],
          [740, 400],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} className="ln thin" pathLength={1} d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} />
        ))}
      </g>

      {/* Toiture & façade */}
      <Zone id="toiture" active={active}>
        <rect className="ln" pathLength={1} x="250" y="90" width="30" height="44" style={o(2)} />
        <path className="ln solid tint" pathLength={1} d="M170 250L215 120H585L630 250Z" style={o(1)} />
        <path className="ln thin" pathLength={1} d="M205 150H398M194 180H398M184 210H398M398 120V250" style={o(3)} />
        <path className="ln" pathLength={1} d="M162 254H638" style={o(2)} />
        <rect className="ln" pathLength={1} x="190" y="254" width="420" height="216" style={o(0)} />
        <path className="ln thin" pathLength={1} d="M190 358H610" style={o(3)} />
        <g className="loss">
          <path d={wave(300, 112, 0, -1)} />
          <path d={wave(400, 112, 0, -1)} />
          <path d={wave(500, 112, 0, -1)} />
        </g>
      </Zone>

      {/* Isolation : combles et murs */}
      <Zone id="isolation" active={active}>
        <rect className="tint" x="190" y="254" width="420" height="18" />
        <rect className="tint" x="190" y="272" width="18" height="198" />
        <rect className="tint" x="592" y="272" width="18" height="198" />
        <path className="ln thin" pathLength={1} d={zigzag(194, 258, 606, 258, 9, 10)} style={o(4)} />
        <path className="ln thin" pathLength={1} d={zigzag(194, 276, 194, 466, 9, 10)} style={o(4)} />
        <path className="ln thin" pathLength={1} d={zigzag(596, 276, 596, 466, 9, 10)} style={o(4)} />
        <g className="loss">
          <path d={wave(182, 310, -1, 0)} />
          <path d={wave(182, 420, -1, 0)} />
          <path d={wave(618, 310, 1, 0)} />
        </g>
      </Zone>

      {/* Menuiseries : fenêtres, porte, baie */}
      <Zone id="menuiseries" active={active}>
        {WINDOWS.map((w) => (
          <g key={`${w.x}-${w.y}`}>
            <rect className="ln tint" pathLength={1} x={w.x} y={w.y} width={w.w} height={w.h} style={o(5)} />
            <path
              className="ln thin"
              pathLength={1}
              d={`M${w.x + w.w / 2} ${w.y}v${w.h}M${w.x} ${w.y + w.h / 2}h${w.w}`}
              style={o(6)}
            />
          </g>
        ))}
        <rect className="ln tint" pathLength={1} x="372" y="378" width="56" height="92" style={o(5)} />
        <path className="ln thin" pathLength={1} d="M382 390h36v32h-36zM417 432v6" style={o(6)} />
        <rect className="ln tint" pathLength={1} x="490" y="378" width="84" height="92" style={o(5)} />
        <path className="ln thin" pathLength={1} d="M532 378v92" style={o(6)} />
        <g className="loss">
          <path d={wave(257, 372, 0.6, -0.8)} />
          <path d={wave(543, 372, 0.6, -0.8)} />
        </g>
      </Zone>

      {/* Chauffage & ventilation : pompe à chaleur, émetteurs, gaines */}
      <Zone id="chauffage" active={active}>
        <rect className="ln solid tint" pathLength={1} x="650" y="414" width="76" height="50" rx="5" style={o(6)} />
        <path className="ln thin" pathLength={1} d="M660 464v6M716 464v6" style={o(7)} />
        <circle className="ln" pathLength={1} cx="688" cy="439" r="17" style={o(7)} />
        <g className="fan">
          <path className="ln thin" pathLength={1} d="M688 439l0-15M688 439l13 7.5M688 439l-13 7.5" style={o(7)} />
        </g>
        <path className="ln xray" d="M650 452H574V350M574 350H232" />
        <rect className="ln xray" x="232" y="340" width="50" height="12" rx="2" />
        <rect className="ln xray" x="518" y="340" width="50" height="12" rx="2" />
        <path className="ln xray" d="M240 290H330V104M330 290H560M255 290v8M400 290v8M545 290v8" />
        <path className="ln" pathLength={1} d="M321 100h18" style={o(7)} />
        <g className="loss">
          <path d={wave(330, 92, 0, -1)} />
        </g>
      </Zone>

      {/* Eau chaude sanitaire : le ballon */}
      <Zone id="eau" active={active}>
        <rect className="ln xray tint" x="306" y="384" width="34" height="78" rx="14" />
        <path className="ln xray" d="M316 384v-12h-14M330 384v-18h26M312 462v8M334 462v8M312 404h22" />
      </Zone>

      {/* Énergie solaire : panneaux et soleil */}
      <Zone id="solaire" active={active}>
        {PANELS.map((p) => (
          <g key={`${p.x}-${p.y}`}>
            <rect className="ln solid tint" pathLength={1} x={p.x} y={p.y} width="35" height="36" rx="2" style={o(8)} />
            <path className="ln thin" pathLength={1} d={`M${p.x + 17.5} ${p.y}v36M${p.x} ${p.y + 18}h35`} style={o(9)} />
          </g>
        ))}
        <circle className="ln tint" pathLength={1} cx="706" cy="92" r="20" style={o(8)} />
        <path
          className="ln thin"
          pathLength={1}
          d="M706 58v-12M706 126v12M672 92h-12M740 92h12M682 68l-8-8M730 68l8-8M730 116l8 8"
          style={o(9)}
        />
        <g className="loss">
          <path d="M686 106L560 168" />
          <path d="M688 114L548 208" />
        </g>
      </Zone>

      {/* Pastilles numérotées, reprises dans la légende */}
      {markers.map((m) => (
        <g key={m.n} className="marker">
          <circle cx={m.x} cy={m.y} r="19" />
          <text x={m.x} y={m.y + 7} textAnchor="middle">
            {m.n}
          </text>
        </g>
      ))}
    </svg>
  )
}
