import Link from 'next/link'

import { ProductCard } from '../../components/ProductCard'
import { Marquee } from '../../components/Marquee'
import {
  ARCHETYPES,
  DROPS,
  PRODUCTS,
  PRODUCT_TYPE_LABEL,
  type ArchetypeId,
  type ProductType,
} from '../../lib/products'

interface ShopPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const TYPES: ProductType[] = ['tee', 'hoodie', 'sweatshirt', 'mug', 'poster', 'sticker-pack']

function first(value: string | string[] | undefined): string | undefined {
  if (!value) return undefined
  return Array.isArray(value) ? value[0] : value
}

function buildHref(
  current: Record<string, string | undefined>,
  key: string,
  value: string | undefined,
): string {
  const next = { ...current }
  if (!value) {
    delete next[key]
  } else {
    next[key] = value
  }
  const qs = new URLSearchParams()
  for (const [k, v] of Object.entries(next)) {
    if (v) qs.set(k, v)
  }
  const query = qs.toString()
  return query ? `/shop?${query}` : '/shop'
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const sp = await searchParams
  const activeArchetype = first(sp.archetype) as ArchetypeId | undefined
  const activeType = first(sp.type) as ProductType | undefined
  const activeDrop = first(sp.drop)

  const current: Record<string, string | undefined> = {
    archetype: activeArchetype,
    type: activeType,
    drop: activeDrop,
  }

  const filtered = PRODUCTS.filter((p) => {
    if (activeArchetype && p.archetype !== activeArchetype) return false
    if (activeType && p.type !== activeType) return false
    if (activeDrop && p.drop !== activeDrop) return false
    return true
  })

  const activeArch = activeArchetype ? ARCHETYPES.find((a) => a.id === activeArchetype) : null

  const heading = activeArch
    ? `${activeArch.name} collection`
    : activeType
      ? `${PRODUCT_TYPE_LABEL[activeType]}s`
      : activeDrop
        ? activeDrop
        : 'All drops'

  const blurb = activeArch
    ? activeArch.tagline
    : activeType
      ? `Every ${PRODUCT_TYPE_LABEL[activeType].toLowerCase()} we currently print.`
      : activeDrop
        ? 'A themed capsule. Wear it like a postmortem.'
        : 'The full catalog. AI-generated, human-approved, doubtfully approved.'

  return (
    <>
      <Marquee
        items={[
          `${PRODUCTS.length} SKUs in rotation`,
          'Filter by archetype, product type, or drop',
          'New drops are hallucinated quarterly',
          'Ethically sourced from a defunct SaaS',
        ]}
      />

      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">shop / catalog</div>
            <h2 className="section-title">{heading}</h2>
          </div>
          <p className="section-blurb">{blurb}</p>
        </div>

        <div className="shop-toolbar">
          <span className="tag">archetype</span>
          <Link
            href={buildHref(current, 'archetype', undefined)}
            className="shop-filter"
            aria-pressed={!activeArchetype}
          >
            all
          </Link>
          {ARCHETYPES.map((a) => (
            <Link
              key={a.id}
              href={buildHref(current, 'archetype', a.id)}
              className="shop-filter"
              aria-pressed={activeArchetype === a.id}
            >
              {a.glyph} {a.name}
            </Link>
          ))}
        </div>

        <div className="shop-toolbar">
          <span className="tag">type</span>
          <Link
            href={buildHref(current, 'type', undefined)}
            className="shop-filter"
            aria-pressed={!activeType}
          >
            all
          </Link>
          {TYPES.map((t) => (
            <Link
              key={t}
              href={buildHref(current, 'type', t)}
              className="shop-filter"
              aria-pressed={activeType === t}
            >
              {PRODUCT_TYPE_LABEL[t]}
            </Link>
          ))}
        </div>

        <div className="shop-toolbar">
          <span className="tag">drop</span>
          <Link
            href={buildHref(current, 'drop', undefined)}
            className="shop-filter"
            aria-pressed={!activeDrop}
          >
            all
          </Link>
          {DROPS.map((d) => (
            <Link
              key={d}
              href={buildHref(current, 'drop', d)}
              className="shop-filter"
              aria-pressed={activeDrop === d}
            >
              {d}
            </Link>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <pre className="ascii">{`  ┌──────────────────────────────┐
  │  0 SKUs match this filter.   │
  │  The pipeline hallucinated   │
  │  nothing for this query.     │
  └──────────────────────────────┘`}</pre>
            <Link href="/shop" className="btn btn-ghost">
              Reset filters
            </Link>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
