import Link from 'next/link'

const COLUMNS = [
  {
    heading: 'Shop',
    links: [
      { href: '/shop', label: 'All drops' },
      {
        href: '/shop?drop=Drop%20001%20%E2%80%94%20Manifest%20Mode',
        label: 'Drop 001 — Manifest Mode',
      },
      { href: '/shop?type=hoodie', label: 'Heavyweight hoodies' },
      { href: '/shop?type=mug', label: 'Desk artifacts' },
    ],
  },
  {
    heading: 'The Lore',
    links: [
      { href: '/archetypes', label: 'Archetypes' },
      { href: '/about', label: 'About the Bros' },
      { href: '/about#manifesto', label: 'Manifesto' },
      { href: '/about#legal', label: 'Parody &amp; legal' },
    ],
  },
  {
    heading: 'Ops',
    links: [
      { href: '/about#shipping', label: 'Shipping &amp; returns' },
      { href: '/about#sizing', label: 'Sizing' },
      { href: '/about#faq', label: 'FAQ' },
      { href: '/about#contact', label: 'Contact (async)' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-mark" aria-hidden>
            VB
          </div>
          <p>
            Vibe Bros Supply Co. is a parody merchandise label for internet tech archetypes. We ship
            first and debug later. So does our checkout.
          </p>
          <p className="footer-fineprint">
            All designs are AI-generated, human-approved, and almost certainly a bad idea. No real
            brands were harmed in the making of this store.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div className="footer-col" key={col.heading}>
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} dangerouslySetInnerHTML={{ __html: l.label }} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} Vibe Bros Supply Co.</span>
        <span className="dot">·</span>
        <span>Private &amp; pre-launch</span>
        <span className="dot">·</span>
        <span>All products are parody. All complaints are async.</span>
        <span className="dot">·</span>
        <Link href="/health" className="footer-status">
          /api/health
        </Link>
      </div>
    </footer>
  )
}
