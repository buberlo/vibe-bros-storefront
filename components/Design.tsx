import { ARCHETYPE_BY_ID, type Archetype, type Product } from '../lib/products'

interface DesignProps {
  product: Product
  className?: string
}

const VIEW_W = 600
const VIEW_H = 720

function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length > maxChars && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return lines
}

function archetypeOf(product: Product): Archetype {
  return ARCHETYPE_BY_ID[product.archetype]
}

function escapeBack(text: string): string {
  // keep back-of-shirt copy on a single visual block; collapse newlines to dots
  return text.replace(/\n/g, ' \u00b7 ')
}

export function Design({ product, className }: DesignProps) {
  const arch = archetypeOf(product)
  const seed = hashStr(product.id + product.slogan)
  const [c1, c2] = arch.palette
  const style = product.designStyle

  return (
    <svg
      className={className}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${arch.name} design: ${product.slogan}`}
    >
      <defs>
        <linearGradient id={`g-${product.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <linearGradient id={`g2-${product.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c1} stopOpacity="0.0" />
          <stop offset="100%" stopColor={c2} stopOpacity="0.9" />
        </linearGradient>
        <pattern id={`grid-${product.id}`} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0 L0 0 0 30" fill="none" stroke={c1} strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
        <filter id={`grain-${product.id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.08" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>

      <rect width={VIEW_W} height={VIEW_H} fill="transparent" />
      {renderStyle(style, product, arch, seed)}

      {/* signature */}
      <text
        x={VIEW_W - 24}
        y={VIEW_H - 24}
        textAnchor="end"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c1}
        fillOpacity="0.55"
      >
        VBSC // {product.id.toUpperCase()}
      </text>
    </svg>
  )
}

function renderStyle(style: string, product: Product, arch: Archetype, seed: number) {
  switch (style) {
    case 'retro-terminal':
      return <RetroTerminal product={product} arch={arch} seed={seed} />
    case 'vaporwave-saas':
      return <VaporwaveSaaS product={product} arch={arch} seed={seed} />
    case 'bootleg-streetwear':
      return <BootlegStreetwear product={product} arch={arch} seed={seed} />
    case 'corporate-dystopia':
      return <CorporateDystopia product={product} arch={arch} seed={seed} />
    case 'fake-conference-merch':
      return <FakeConference product={product} arch={arch} seed={seed} />
    case 'startup-pitch-deck':
      return <StartupPitchDeck product={product} arch={arch} seed={seed} />
    case 'fake-achievement-badges':
      return <AchievementBadges product={product} arch={arch} seed={seed} />
    default:
      return <RetroTerminal product={product} arch={arch} seed={seed} />
  }
}

function RetroTerminal({ product, arch }: { product: Product; arch: Archetype; seed: number }) {
  const [c1] = arch.palette
  const lines = wrapText(product.slogan, 22)
  const fontSize = lines.length > 3 ? 34 : 44
  const startY = 300 - ((lines.length - 1) * fontSize) / 2
  const prompt = `vibebros@${arch.id}:~$`
  const back = product.back ? escapeBack(product.back) : null

  return (
    <g>
      <rect
        x="60"
        y="120"
        width="480"
        height="480"
        rx="14"
        fill="#0b0e14"
        stroke={c1}
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <rect x="60" y="120" width="480" height="44" rx="14" fill={c1} fillOpacity="0.12" />
      <circle cx="92" cy="142" r="7" fill="#f85149" />
      <circle cx="116" cy="142" r="7" fill="#f5c542" />
      <circle cx="140" cy="142" r="7" fill="#3fb950" />
      <text
        x={VIEW_W / 2}
        y="147"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c1}
        fillOpacity="0.7"
      >
        terminal — {arch.id}.sh
      </text>

      <text
        x="92"
        y={startY}
        fontFamily="ui-monospace, monospace"
        fontSize="22"
        fill={c1}
        fillOpacity="0.8"
      >
        {prompt}
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x="92"
          y={startY + 50 + i * fontSize}
          fontFamily="ui-monospace, monospace"
          fontSize={fontSize}
          fontWeight="700"
          fill="#e6e9ef"
        >
          {line}
        </text>
      ))}
      {back ? (
        <text
          x="92"
          y={startY + 50 + lines.length * fontSize + 30}
          fontFamily="ui-monospace, monospace"
          fontSize="18"
          fill={c1}
          fillOpacity="0.7"
        >
          # {back}
        </text>
      ) : null}
      <text
        x="92"
        y={startY + 50 + lines.length * fontSize + (back ? 64 : 30)}
        fontFamily="ui-monospace, monospace"
        fontSize="22"
        fill={c1}
      >
        _
      </text>
      <rect
        x="60"
        y="120"
        width="480"
        height="480"
        fill={`url(#grain-${product.id})`}
        opacity="0.5"
      />
    </g>
  )
}

function VaporwaveSaaS({
  product,
  arch,
  seed,
}: {
  product: Product
  arch: Archetype
  seed: number
}) {
  const [c1] = arch.palette
  const lines = wrapText(product.slogan.toUpperCase(), 18)
  const fontSize = lines.length > 3 ? 46 : 58
  const startY = 360 - ((lines.length - 1) * fontSize) / 2

  return (
    <g>
      <rect x="0" y="380" width={VIEW_W} height="200" fill={`url(#g2-${product.id})`} />
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#grid-${product.id})`} />
      {/* sun */}
      <circle cx={VIEW_W / 2} cy="180" r="90" fill={`url(#g-${product.id})`} />
      <rect x="0" y="180" width={VIEW_W} height="14" fill="#0b0e14" />
      <rect x="0" y="200" width={VIEW_W} height="8" fill="#0b0e14" />
      <rect x="0" y="216" width={VIEW_W} height="5" fill="#0b0e14" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={VIEW_W / 2}
          y={startY + i * fontSize}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="900"
          fontStyle="italic"
          fill="#0b0e14"
          stroke={c1}
          strokeWidth="2"
          paintOrder="stroke"
          letterSpacing="-1"
        >
          {line}
        </text>
      ))}
      <text
        x={VIEW_W / 2}
        y={VIEW_H - 80}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="16"
        fill="#e6e9ef"
        fillOpacity="0.7"
        letterSpacing="6"
      >
        {arch.name.toUpperCase()} — EST. {1900 + (seed % 125)}
      </text>
    </g>
  )
}

function BootlegStreetwear({ product, arch }: { product: Product; arch: Archetype; seed: number }) {
  const [c1, c2] = arch.palette
  const lines = wrapText(product.slogan.toUpperCase(), 16)
  const fontSize = lines.length > 3 ? 52 : 64
  const startY = 360 - ((lines.length - 1) * fontSize) / 2

  return (
    <g>
      <rect x="40" y="80" width={VIEW_W - 80} height={VIEW_H - 160} fill={c2} />
      <rect
        x="40"
        y="80"
        width={VIEW_W - 80}
        height={VIEW_H - 160}
        fill={`url(#grain-${product.id})`}
      />
      <rect x="40" y="80" width={VIEW_W - 80} height="60" fill={c1} />
      <rect x="40" y={VIEW_H - 140} width={VIEW_W - 80} height="60" fill={c1} />
      <text
        x={VIEW_W / 2}
        y="118"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="20"
        fontWeight="700"
        fill="#0b0e14"
        letterSpacing="4"
      >
        VIBE BROS SUPPLY CO.
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x={VIEW_W / 2}
          y={startY + i * fontSize}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="900"
          fill="#0b0e14"
          letterSpacing="-2"
        >
          {line}
        </text>
      ))}
      <text
        x={VIEW_W / 2}
        y={VIEW_H - 100}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="16"
        fontWeight="700"
        fill="#0b0e14"
        letterSpacing="3"
      >
        {arch.glyph} · {arch.name.toUpperCase()} · NO REFUNDS ON VIBES
      </text>
    </g>
  )
}

function CorporateDystopia({
  product,
  arch,
  seed,
}: {
  product: Product
  arch: Archetype
  seed: number
}) {
  const [c1] = arch.palette
  const lines = wrapText(product.slogan, 26)
  const fontSize = lines.length > 3 ? 30 : 38
  const startY = 360 - ((lines.length - 1) * fontSize) / 2
  const back = product.back ? escapeBack(product.back) : null

  return (
    <g>
      <rect
        x="80"
        y="120"
        width={VIEW_W - 160}
        height={VIEW_H - 240}
        fill="#f4f5f7"
        stroke={c1}
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <rect x="80" y="120" width={VIEW_W - 160} height="48" fill={c1} />
      <text
        x="100"
        y="151"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="16"
        fontWeight="700"
        fill="#0b0e14"
        letterSpacing="2"
      >
        INTERNAL MEMO — CONFIDENTIAL
      </text>
      <text
        x={VIEW_W - 100}
        y="151"
        textAnchor="end"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill="#0b0e14"
      >
        REF: {product.id.toUpperCase()}/{((seed % 900) + 100).toString()}
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x={VIEW_W / 2}
          y={startY + i * fontSize}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="600"
          fill="#0b0e14"
        >
          {line}
        </text>
      ))}
      {back ? (
        <text
          x={VIEW_W / 2}
          y={startY + lines.length * fontSize + 24}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="16"
          fontStyle="italic"
          fill="#0b0e14"
          fillOpacity="0.6"
        >
          {back}
        </text>
      ) : null}
      <rect x={120} y={VIEW_H - 200} width={VIEW_W - 240} height="2" fill={c1} fillOpacity="0.4" />
      <text
        x={120}
        y={VIEW_H - 168}
        fontFamily="ui-monospace, monospace"
        fontSize="13"
        fill="#0b0e14"
        fillOpacity="0.65"
      >
        AUTHORIZED BY: {arch.name.toUpperCase()}
      </text>
      <text
        x={120}
        y={VIEW_H - 148}
        fontFamily="ui-monospace, monospace"
        fontSize="13"
        fill="#0b0e14"
        fillOpacity="0.65"
      >
        DISTRIBUTION: ALL HANDS · BURN AFTER READING
      </text>
    </g>
  )
}

function FakeConference({
  product,
  arch,
  seed,
}: {
  product: Product
  arch: Archetype
  seed: number
}) {
  const [c1, c2] = arch.palette
  const lines = wrapText(product.slogan, 24)
  const fontSize = lines.length > 3 ? 30 : 38
  const startY = 380 - ((lines.length - 1) * fontSize) / 2
  const year = 2024 + (seed % 3)

  return (
    <g>
      <rect
        x="100"
        y="100"
        width={VIEW_W - 200}
        height={VIEW_H - 200}
        rx="18"
        fill="#0b0e14"
        stroke={c1}
        strokeWidth="2"
      />
      <rect
        x="100"
        y="100"
        width={VIEW_W - 200}
        height="120"
        rx="18"
        fill={`url(#g-${product.id})`}
      />
      <text
        x={VIEW_W / 2}
        y="150"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fontWeight="700"
        fill="#0b0e14"
        letterSpacing="4"
      >
        VIBEBROSCON {year}
      </text>
      <text
        x={VIEW_W / 2}
        y="184"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="22"
        fontWeight="800"
        fill="#0b0e14"
      >
        {arch.name} Track
      </text>
      <text
        x={VIEW_W / 2}
        y="240"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="13"
        fill={c1}
        letterSpacing="3"
      >
        KEYNOTE — DAY {1 + (seed % 3)}
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x={VIEW_W / 2}
          y={startY + i * fontSize}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="800"
          fill="#e6e9ef"
        >
          {line}
        </text>
      ))}
      <text
        x={VIEW_W / 2}
        y={VIEW_H - 160}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c2}
        fillOpacity="0.85"
      >
        ROOM: {arch.glyph}-{((seed % 900) + 100).toString()} · WIFI: vibes-only
      </text>
    </g>
  )
}

function StartupPitchDeck({
  product,
  arch,
  seed,
}: {
  product: Product
  arch: Archetype
  seed: number
}) {
  const [c1, c2] = arch.palette
  const lines = wrapText(product.slogan, 22)
  const fontSize = lines.length > 3 ? 34 : 44
  const startY = 320 - ((lines.length - 1) * fontSize) / 2
  const back = product.back ? escapeBack(product.back) : null

  return (
    <g>
      <rect
        x="60"
        y="90"
        width={VIEW_W - 120}
        height={VIEW_H - 180}
        rx="10"
        fill="#0b0e14"
        stroke={c1}
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <rect x="60" y="90" width={VIEW_W - 120} height="6" fill={c1} />
      <text
        x="80"
        y="126"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c1}
        letterSpacing="2"
      >
        SLIDE {1 + (seed % 12)} / 47
      </text>
      <text
        x={VIEW_W - 80}
        y="126"
        textAnchor="end"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c2}
      >
        {arch.name} — Seed
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x="80"
          y={startY + i * fontSize}
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="800"
          fill="#e6e9ef"
        >
          {line}
        </text>
      ))}
      <rect x="80" y="430" width="160" height="6" fill={c1} />
      <text
        x="80"
        y="470"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="18"
        fill="#e6e9ef"
        fillOpacity="0.85"
      >
        • TAM: everyone with a keyboard
      </text>
      <text
        x="80"
        y="500"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="18"
        fill="#e6e9ef"
        fillOpacity="0.85"
      >
        • Moat: vibes
      </text>
      <text
        x="80"
        y="530"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="18"
        fill="#e6e9ef"
        fillOpacity="0.85"
      >
        • GTM: post and pray
      </text>
      {back ? (
        <text
          x="80"
          y="585"
          fontFamily="ui-monospace, monospace"
          fontSize="16"
          fill={c1}
          fillOpacity="0.8"
        >
          appendix: {back}
        </text>
      ) : null}
    </g>
  )
}

function AchievementBadges({ product, arch }: { product: Product; arch: Archetype; seed: number }) {
  const [c1, c2] = arch.palette
  const lines = wrapText(product.slogan.toUpperCase(), 20)
  const fontSize = lines.length > 3 ? 34 : 44
  const startY = 540

  const badges = [c1, c2, c1, c2, c1]
  const badgeGlyphs = [arch.glyph, '\u2605', arch.glyph, '\u2605', arch.glyph]

  return (
    <g>
      <rect width={VIEW_W} height={VIEW_H} fill="#0b0e14" />
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#grid-${product.id})`} />
      {badges.map((b, i) => {
        const cx = 110 + i * 95
        const cy = 240
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="42" fill={b} fillOpacity="0.18" stroke={b} strokeWidth="2" />
            <circle cx={cx} cy={cy} r="30" fill={b} fillOpacity="0.35" />
            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize="22"
              fontWeight="800"
              fill="#0b0e14"
            >
              {badgeGlyphs[i] ?? arch.glyph}
            </text>
          </g>
        )
      })}
      {lines.map((line, i) => (
        <text
          key={i}
          x={VIEW_W / 2}
          y={startY + i * fontSize}
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize={fontSize}
          fontWeight="900"
          fill="#e6e9ef"
          letterSpacing="-1"
        >
          {line}
        </text>
      ))}
      <text
        x={VIEW_W / 2}
        y={VIEW_H - 80}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill={c1}
        fillOpacity="0.7"
        letterSpacing="4"
      >
        ACHIEVEMENT UNLOCKED — {arch.name.toUpperCase()}
      </text>
    </g>
  )
}
