import type { Product } from '../lib/products'
import { Design } from './Design'

interface ProductMockupProps {
  product: Product
  color?: string
  className?: string
}

const FABRIC: Record<string, { fill: string; stroke: string; label: string }> = {
  Onyx: { fill: '#1a1d24', stroke: '#0b0e14', label: 'Onyx' },
  Bone: { fill: '#e8e4d8', stroke: '#c9c3b1', label: 'Bone' },
  Slate: { fill: '#4a5260', stroke: '#2c323d', label: 'Slate' },
  Clay: { fill: '#a87860', stroke: '#6f4f3c', label: 'Clay' },
  'Matte Black': { fill: '#16181d', stroke: '#0b0e14', label: 'Matte Black' },
  'Off-White': { fill: '#ece8de', stroke: '#cfc9b8', label: 'Off-White' },
  'LinkedIn Navy': { fill: '#0a66c2', stroke: '#084c95', label: 'LinkedIn Navy' },
  Holographic: { fill: 'url(#holo)', stroke: '#7c9cff', label: 'Holographic' },
}

function fabricFor(color: string) {
  return FABRIC[color] ?? FABRIC['Onyx'] ?? { fill: '#1a1d24', stroke: '#0b0e14', label: color }
}

export function ProductMockup({ product, color, className }: ProductMockupProps) {
  const fabric = fabricFor(color ?? product.colors[0] ?? 'Onyx')

  return (
    <svg
      className={className}
      viewBox="0 0 600 720"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${product.title} mockup in ${fabric.label}`}
    >
      <defs>
        <linearGradient id="holo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c9cff" />
          <stop offset="40%" stopColor="#ff4fd8" />
          <stop offset="70%" stopColor="#3fb950" />
          <stop offset="100%" stopColor="#f5c542" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="720" fill="#0e1219" />
      <rect width="600" height="720" fill="url(#sheen)" />
      <ellipse cx="300" cy="688" rx="220" ry="22" fill="url(#floor)" />

      {renderGarment(product.type, fabric.fill, fabric.stroke, product)}
    </svg>
  )
}

function renderGarment(type: Product['type'], fill: string, stroke: string, product: Product) {
  switch (type) {
    case 'tee':
      return <Tee fill={fill} stroke={stroke} product={product} />
    case 'hoodie':
      return <Hoodie fill={fill} stroke={stroke} product={product} />
    case 'sweatshirt':
      return <Hoodie fill={fill} stroke={stroke} product={product} hooded={false} />
    case 'mug':
      return <Mug fill={fill} stroke={stroke} product={product} />
    case 'poster':
      return <Poster fill={fill} stroke={stroke} product={product} />
    case 'sticker-pack':
      return <StickerPack fill={fill} stroke={stroke} product={product} />
    default:
      return <Tee fill={fill} stroke={stroke} product={product} />
  }
}

interface GarmentProps {
  fill: string
  stroke: string
  product: Product
}

function Tee({ fill, stroke, product }: GarmentProps) {
  return (
    <g>
      <path
        d="M150 150 L230 110 Q300 150 370 110 L450 150 L490 200 L430 240 L430 600 Q300 640 170 600 L170 240 L110 200 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
      />
      <path
        d="M230 110 Q300 150 370 110"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M170 240 L170 600 Q300 640 430 600 L430 240"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.3"
      />
      <NestedDesign product={product} x={170} y={250} w={260} h={312} />
    </g>
  )
}

function Hoodie({ fill, stroke, product, hooded = true }: GarmentProps & { hooded?: boolean }) {
  return (
    <g>
      <path
        d="M140 170 L230 130 Q300 170 370 130 L460 170 L510 230 L450 280 L450 610 Q300 650 150 610 L150 280 L90 230 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
      />
      {hooded ? (
        <path
          d="M230 130 Q300 80 370 130 Q340 170 300 170 Q260 170 230 130 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
        />
      ) : null}
      <path
        d="M300 170 L300 610"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.25"
      />
      <path
        d="M250 280 L300 320 L350 280"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.4"
      />
      <path
        d="M150 280 L150 610 Q300 650 450 610 L450 280"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeOpacity="0.3"
      />
      <NestedDesign product={product} x={180} y={290} w={240} h={288} />
    </g>
  )
}

function Mug({ fill, stroke, product }: GarmentProps) {
  return (
    <g>
      <rect
        x="170"
        y="220"
        width="260"
        height="280"
        rx="18"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
      />
      <path
        d="M430 260 Q500 260 500 340 Q500 420 430 420"
        fill="none"
        stroke={stroke}
        strokeWidth="14"
      />
      <ellipse cx="300" cy="220" rx="130" ry="20" fill={stroke} fillOpacity="0.4" />
      <NestedDesign product={product} x={190} y={250} w={220} h={220} />
    </g>
  )
}

function Poster({ stroke, product }: GarmentProps) {
  return (
    <g>
      <rect
        x="120"
        y="80"
        width="360"
        height="560"
        fill="#0b0e14"
        stroke={stroke}
        strokeWidth="2"
      />
      <rect
        x="120"
        y="80"
        width="360"
        height="560"
        fill="none"
        stroke={stroke}
        strokeOpacity="0.4"
        strokeWidth="6"
      />
      <NestedDesign product={product} x={140} y={100} w={320} h={520} />
    </g>
  )
}

function StickerPack({ fill, stroke, product }: GarmentProps) {
  return (
    <g>
      <rect
        x="80"
        y="120"
        width="440"
        height="480"
        rx="14"
        fill="#0e1219"
        stroke={stroke}
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <text
        x={300}
        y={170}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        fill="#8b95a7"
        letterSpacing="3"
      >
        PACK OF 5 · HOLOGRAPHIC VINYL
      </text>
      <StickerSwatch
        x={120}
        y={210}
        w={180}
        h={170}
        fill={fill}
        stroke={stroke}
        product={product}
      />
      <StickerSwatch
        x={320}
        y={210}
        w={180}
        h={170}
        fill={fill}
        stroke={stroke}
        product={product}
      />
      <StickerSwatch
        x={120}
        y={400}
        w={180}
        h={170}
        fill={fill}
        stroke={stroke}
        product={product}
      />
      <StickerSwatch
        x={320}
        y={400}
        w={180}
        h={170}
        fill={fill}
        stroke={stroke}
        product={product}
      />
      <text
        x={300}
        y={560}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="12"
        fill="#8b95a7"
      >
        +1 mystery sticker (weird one)
      </text>
    </g>
  )
}

function StickerSwatch({
  x,
  y,
  w,
  h,
  fill,
  stroke,
  product,
}: {
  x: number
  y: number
  w: number
  h: number
  fill: string
  stroke: string
  product: Product
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <NestedDesign product={product} x={x + 10} y={y + 10} w={w - 20} h={h - 20} />
    </g>
  )
}

function NestedDesign({
  product,
  x,
  y,
  w,
  h,
}: {
  product: Product
  x: number
  y: number
  w: number
  h: number
}) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 600 720" preserveAspectRatio="xMidYMid meet">
      <Design product={product} />
    </svg>
  )
}
