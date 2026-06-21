import Link from 'next/link'
import type { Metadata } from 'next'

import { Marquee } from '../../components/Marquee'
import { ARCHETYPES, PRODUCTS } from '../../lib/products'

export const metadata: Metadata = {
  title: 'Archetypes',
  description:
    'The seven internet tech archetypes that power every Vibe Bros Supply Co. collection: vibe coders, prompt archaeologists, Kubernetes goblins, AI founders, LinkedIn gurus, crypto evangelists, and productivity monks.',
}

export default function ArchetypesPage() {
  return (
    <>
      <Marquee
        items={[
          'Seven archetypes. One shared vibe budget.',
          'If you felt attacked, that is the correct reaction.',
          'Pick the one that hurt the most to read',
        ]}
      />

      <section className="prose">
        <div className="section-eyebrow">the cast / archetypes</div>
        <h1>The archetypes.</h1>
        <p className="lead">
          Every Vibe Bros Supply Co. piece belongs to an internet tech archetype. The humor targets
          the <em>situation</em>, never a real person. If a description felt personally aimed at
          you, that is the algorithm working as intended. We do not apologize. We do, however, sell
          you the shirt.
        </p>

        <div className="archetype-grid" style={{ marginTop: 40, maxWidth: 'none' }}>
          {ARCHETYPES.map((a) => {
            const count = PRODUCTS.filter((p) => p.archetype === a.id).length
            return (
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
                <span className="archetype-link">
                  shop {count} piece{count === 1 ? '' : 's'} →
                </span>
              </Link>
            )
          })}
        </div>

        <h2>How we choose archetypes</h2>
        <p>
          An archetype has to be <strong>broad enough to sell</strong> but{' '}
          <strong>specific enough to feel insider</strong>. It has to be immediately recognizable to
          anyone who has spent too long on the internet, printable on cotton, and survivable in a
          legal review. We avoid real people, protected groups, real brand logos, and direct
          trademark abuse. The humor is about the <em>type</em>, not the person.
        </p>

        <blockquote>
          A good design is somewhat painful because it is true. A great design is painful because it
          is true <em>and</em> it is you.
        </blockquote>

        <h2>What is and is not allowed</h2>
        <ul>
          <li>Slogans target archetypes and situations — never individuals.</li>
          <li>No public figures as design subjects.</li>
          <li>No copied meme art, no copied brand logos, no real characters.</li>
          <li>No politics, no slurs, no harassment, no protected classes.</li>
          <li>Sharp but not cruel. Absurd but not gratuitous.</li>
        </ul>

        <p>
          Every candidate design runs through a quality gate (M3, in progress) that scores
          trademark, copyright, offensive, and printability risk before a human ever sees it. The
          human then approves it doubtfully. That is the pipeline.
        </p>

        <div className="hero-cta" style={{ marginTop: 32 }}>
          <Link href="/shop" className="btn btn-primary">
            Shop all collections →
          </Link>
          <Link href="/about" className="btn btn-ghost">
            Read the manifesto
          </Link>
        </div>
      </section>
    </>
  )
}
