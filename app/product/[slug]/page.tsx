import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

import { ProductCard } from '../../../components/ProductCard'
import { ProductDetail } from '../../../components/ProductDetail'
import { Marquee } from '../../../components/Marquee'
import {
  ARCHETYPES,
  ARCHETYPE_BY_ID,
  PRODUCT_BY_SLUG,
  PRODUCT_TYPE_LABEL,
  PRODUCTS,
} from '../../../lib/products'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = PRODUCT_BY_SLUG[slug]
  if (!product) {
    return { title: 'Not found' }
  }
  const arch = ARCHETYPE_BY_ID[product.archetype]
  return {
    title: product.title,
    description: `${product.slogan} — ${arch.name} ${PRODUCT_TYPE_LABEL[product.type]}. ${product.description}`,
    robots: { index: false, follow: false },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = PRODUCT_BY_SLUG[slug]
  if (!product) {
    notFound()
  }

  const arch = ARCHETYPES.find((a) => a.id === product.archetype)
  const related = PRODUCTS.filter(
    (p) => p.archetype === product.archetype && p.slug !== product.slug,
  ).slice(0, 4)

  return (
    <>
      <Marquee
        items={[
          `${product.drop} · ${arch?.name ?? ''}`,
          'Print-on-demand. Demand-on-print. Either way, vibes.',
          'Mock checkout — no card, no fulfillment, no regrets',
        ]}
      />

      <section className="wrap">
        <ProductDetail product={product} />

        <div className="divider" />

        <div className="product-detail-grid">
          <div>
            <h3
              style={{
                fontSize: 16,
                marginBottom: 12,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontFamily: 'var(--mono)',
              }}
            >
              Spec sheet
            </h3>
            <div className="spec-list">
              <div className="spec-row">
                <div className="spec-key">Archetype</div>
                <div className="spec-val">{arch?.name}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Product type</div>
                <div className="spec-val">{PRODUCT_TYPE_LABEL[product.type]}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Design style</div>
                <div className="spec-val">{product.designStyle}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Drop</div>
                <div className="spec-val">{product.drop}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">SKU</div>
                <div className="spec-val">{product.id.toUpperCase()}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Sizes</div>
                <div className="spec-val">{product.sizes.join(' · ')}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Colors</div>
                <div className="spec-val">{product.colors.join(' · ')}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Tags</div>
                <div className="spec-val">{product.tags.join(', ')}</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Slogan</div>
                <div className="spec-val">{product.slogan}</div>
              </div>
              {product.back ? (
                <div className="spec-row">
                  <div className="spec-key">Back copy</div>
                  <div className="spec-val">{product.back}</div>
                </div>
              ) : null}
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: 16,
                marginBottom: 12,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontFamily: 'var(--mono)',
              }}
            >
              Quality gate transcript
            </h3>
            <div className="spec-list">
              <div className="spec-row">
                <div className="spec-key">Trademark risk</div>
                <div className="spec-val" style={{ color: 'var(--ok)' }}>
                  low
                </div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Copyright risk</div>
                <div className="spec-val" style={{ color: 'var(--ok)' }}>
                  low
                </div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Offensive risk</div>
                <div className="spec-val" style={{ color: 'var(--warn)' }}>
                  mildly personal
                </div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Printability</div>
                <div className="spec-val" style={{ color: 'var(--ok)' }}>
                  verified
                </div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Quality score</div>
                <div className="spec-val">8.4 / 10</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Recommendation</div>
                <div className="spec-val" style={{ color: 'var(--accent)' }}>
                  approve (doubtfully)
                </div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Reviewer</div>
                <div className="spec-val">@buberlo (human)</div>
              </div>
              <div className="spec-row">
                <div className="spec-key">Provider</div>
                <div className="spec-val">codex · mock</div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="section" style={{ paddingBlock: 'clamp(40px,7vw,80px) 0' }}>
            <div className="section-head">
              <div>
                <div className="section-eyebrow">more from the archetype</div>
                <h2 className="section-title">Also for the {arch?.name}.</h2>
              </div>
              <Link href={`/shop?archetype=${product.archetype}`} className="btn btn-ghost">
                View full collection →
              </Link>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        ) : null}

        <div className="row" style={{ justifyContent: 'center', margin: '40px 0 0' }}>
          <Link href="/shop" className="btn btn-ghost">
            ← Back to shop
          </Link>
        </div>
      </section>
    </>
  )
}
