import Link from 'next/link'

import { Marquee } from '../components/Marquee'
import { ProductCard } from '../components/ProductCard'
import { ARCHETYPES, PRODUCTS } from '../lib/products'

const FEATURED_SLUGS = [
  'works-on-my-prompt-tee',
  'manifest-software-hoodie',
  'no-users-incredible-vibes-tee',
  'yaml-made-me-who-i-am-tee',
  'down-97-still-early-tee',
  'morning-routine-has-dependencies-tee',
  'burnout-into-personal-brand-tee',
  'bug-in-paragraph-47-poster',
]

export default function Home() {
  const featured = FEATURED_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  )

  return (
    <>
      <Marquee />

      <section className="hero">
        <span className="hero-eyebrow">
          <span className="pulse" aria-hidden />
          Drop 001 — Manifest Mode · shipping now (or at least vibes-shipping)
        </span>

        <h1 className="hero-title">
          Merch for people who <span className="accent">ship first</span> and{' '}
          <span className="strike">debug later</span>.
        </h1>

        <p className="hero-sub">
          A parody print-on-demand label for internet tech archetypes. Every design is{' '}
          <strong>AI-generated, human-approved, and doubtfully approved</strong>. We sell tees,
          hoodies, mugs, posters, and stickers to vibe coders, Kubernetes goblins, AI founders,
          LinkedIn gurus, and other deeply online professionals who deserve to wear their own
          personality as a warning label.
        </p>

        <div className="hero-cta">
          <Link href="/shop" className="btn btn-primary">
            Enter the store →
          </Link>
          <Link href="/archetypes" className="btn btn-ghost">
            Read the lore
          </Link>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">{PRODUCTS.length}</div>
            <div className="hero-stat-label">SKUs hallucinated</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">{ARCHETYPES.length}</div>
            <div className="hero-stat-label">Archetypes roasted</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">$0</div>
            <div className="hero-stat-label">Revenue (pre-launch, post-vibes)</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">∞</div>
            <div className="hero-stat-label">Backlog of bad ideas</div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">bestsellers / featured</div>
            <h2 className="section-title">The starter pack.</h2>
          </div>
          <p className="section-blurb">
            Eight pieces selected by an algorithm with confidence issues. Buy one for yourself, one
            for the coworker you tolerate, and one for the production incident you caused.
          </p>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 28 }}>
          <Link href="/shop" className="btn btn-ghost">
            View all {PRODUCTS.length} pieces →
          </Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">the cast / archetypes</div>
            <h2 className="section-title">Seven archetypes. One shared vibe budget.</h2>
          </div>
          <p className="section-blurb">
            Each collection is built around an internet tech archetype. Pick the one that hurt the
            most to read.
          </p>
        </div>
        <div className="archetype-grid">
          {ARCHETYPES.map((a) => (
            <Link
              key={a.id}
              href={`/shop?archetype=${a.id}`}
              className="archetype-card"
              style={
                {
                  '--arch-a': a.palette[0],
                  '--arch-b': a.palette[1],
                  '--arch-glow': a.palette[0],
                } as React.CSSProperties
              }
            >
              <span className="archetype-glyph" aria-hidden>
                {a.glyph}
              </span>
              <div className="archetype-name">{a.name}</div>
              <div className="archetype-tagline">{a.tagline}</div>
              <p className="archetype-lore">{a.lore}</p>
              <span className="archetype-link">shop the archetype →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="order-confirmation" style={{ textAlign: 'left' }}>
          <div className="section-eyebrow">the bros / manifesto</div>
          <h2 style={{ fontSize: 'clamp(26px, 4.4vw, 44px)', marginTop: 8 }}>
            We are not a T-shirt shop. We are a meme-to-commerce operating system that occasionally
            prints cotton.
          </h2>
          <p style={{ color: 'var(--muted)', marginTop: 16, maxWidth: '62ch' }}>
            Vibe Bros Supply Co. is a software system that continuously creates, validates,
            publishes, sells, fulfills, analyzes, and improves humorous tech-culture merchandise.
            The first brand it runs is this one. You are looking at the storefront. The factory is
            in the back. The founder is a CLI. The investor is a karma event.
          </p>
          <div className="hero-cta" style={{ marginTop: 24 }}>
            <Link href="/about" className="btn btn-primary">
              Read the full manifesto →
            </Link>
            <Link href="/about#legal" className="btn btn-ghost">
              Parody &amp; legal
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
