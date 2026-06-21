interface MarqueeProps {
  items?: string[]
  className?: string
}

const DEFAULT_ITEMS = [
  'DROP 001 — MANIFEST MODE is live',
  'Free shipping on hallucinated orders over $0',
  'New: Kubernetes Goblin control plane collection',
  'All designs AI-generated, human-approved, doubtfully approved',
  'Pre-revenue pricing. Post-reality quality.',
  'We ship to your cluster, your closet, and your coping mechanism',
  'Ethically sourced from a defunct SaaS',
]

export function Marquee({ items = DEFAULT_ITEMS, className }: MarqueeProps) {
  const doubled = [...items, ...items]
  return (
    <div className={`marquee ${className ?? ''}`} aria-hidden>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-item" key={i}>
            <span className="marquee-dot" aria-hidden>
              ✦
            </span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
