'use client'

import Link from 'next/link'

import { ProductMockup } from '../../components/ProductMockup'
import { useCart, formatCents } from '../../lib/cart'
import { PRODUCT_BY_SLUG } from '../../lib/products'

const FREE_SHIPPING_THRESHOLD = 0
const TAX_RATE = 0.0

export default function CartPage() {
  const { lines, subtotal, count, setQty, remove, clear } = useCart()

  if (lines.length === 0) {
    return (
      <div className="empty-state">
        <pre className="ascii">{`       ┌─────────────────────────────────┐
       │   your cart is empty.           │
       │   your backlog, however,        │
       │   is not.                       │
       └─────────────────────────────────┘`}</pre>
        <h1 style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 800 }}>
          Nothing to ship. Nothing to regret.
        </h1>
        <p className="muted" style={{ maxWidth: '48ch', margin: '14px auto 28px' }}>
          You have not added anything yet. The pipeline is disappointed but patient. Begin a
          relationship with a piece of cotton below.
        </p>
        <Link href="/shop" className="btn btn-primary">
          Browse the catalog →
        </Link>
      </div>
    )
  }

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 599
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + shipping + tax

  return (
    <section className="wrap cart-shell">
      <div>
        <div className="section-eyebrow">
          cart / {count} item{count === 1 ? '' : 's'}
        </div>
        <h1 className="section-title" style={{ margin: '8px 0 24px' }}>
          Review before you ship.
        </h1>

        <div className="cart-lines">
          {lines.map((line) => {
            const product = PRODUCT_BY_SLUG[line.slug]
            return (
              <div className="cart-line" key={line.key}>
                <div className="cart-line-media">
                  {product ? <ProductMockup product={product} color={line.color} /> : null}
                </div>
                <div>
                  <Link href={`/product/${line.slug}`} className="cart-line-title">
                    {line.title}
                  </Link>
                  <div className="cart-line-variant">
                    {line.color} · size {line.size} · {line.archetype}
                  </div>
                  <div className="cart-line-controls">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        aria-label="decrease quantity"
                        onClick={() => setQty(line.key, line.qty - 1)}
                      >
                        −
                      </button>
                      <span className="qty-value">{line.qty}</span>
                      <button
                        type="button"
                        aria-label="increase quantity"
                        onClick={() => setQty(line.key, line.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-line-remove"
                      onClick={() => remove(line.key)}
                    >
                      remove
                    </button>
                  </div>
                </div>
                <div className="cart-line-price">{formatCents(line.lineTotal)}</div>
              </div>
            )
          })}
        </div>

        <div className="row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
          <button type="button" className="cart-line-remove" onClick={clear}>
            clear cart
          </button>
          <Link href="/shop" className="btn btn-ghost">
            ← keep shopping
          </Link>
        </div>
      </div>

      <aside className="cart-summary">
        <h2>Summary</h2>
        <div className="cart-summary-row">
          <span>Subtotal</span>
          <strong>{formatCents(subtotal)}</strong>
        </div>
        <div className="cart-summary-row">
          <span>Shipping</span>
          <strong>{shipping === 0 ? 'free (vibes-funded)' : formatCents(shipping)}</strong>
        </div>
        <div className="cart-summary-row">
          <span>Taxes (hallucinated)</span>
          <strong>{formatCents(tax)}</strong>
        </div>
        <div className="cart-summary-total">
          <span>Total</span>
          <span>{formatCents(total)}</span>
        </div>
        <Link href="/checkout" className="btn btn-primary btn-block">
          Proceed to mock checkout →
        </Link>
        <p className="cart-summary-note">
          No payment will be processed. No order will be placed. No POD provider will be notified.
          This is a storefront simulation running entirely in your browser. Your data does not leave
          this tab.
        </p>
      </aside>
    </section>
  )
}
