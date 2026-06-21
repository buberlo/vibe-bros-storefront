'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { useCart } from '../lib/cart'

const NAV = [
  { href: '/shop', label: 'Shop' },
  { href: '/archetypes', label: 'Archetypes' },
  { href: '/about', label: 'About' },
]

export function Header() {
  const { count } = useCart()
  const pathname = usePathname()

  return (
    <header className="site-header">
      <Link href="/" className="brandmark" aria-label="Vibe Bros Supply Co. home">
        <span className="brandmark-glyph" aria-hidden>
          VB
        </span>
        <span className="brandmark-text">
          Vibe Bros Supply Co.
          <em>merch for people who ship first &amp; debug later</em>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? 'site-nav-link is-active' : 'site-nav-link'}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <Link href="/cart" className="cart-pill" aria-label={`Cart with ${count} items`}>
        <span className="cart-pill-icon" aria-hidden>
          {/* hanger */}
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 4a2.5 2.5 0 1 0 .01 5" />
            <path d="M12 9v3" />
            <path d="M5 21l7-9 7 9z" />
          </svg>
        </span>
        <span className="cart-pill-label">Cart</span>
        <span className="cart-pill-count" data-empty={count === 0}>
          {count}
        </span>
      </Link>
    </header>
  )
}
