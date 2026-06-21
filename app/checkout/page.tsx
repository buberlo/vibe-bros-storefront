'use client'

import { useState } from 'react'
import Link from 'next/link'

import { useCart, formatCents } from '../../lib/cart'

interface CheckoutForm {
  email: string
  name: string
  address: string
  city: string
  postal: string
  country: string
  card: string
  expiry: string
  cvc: string
}

const EMPTY: CheckoutForm = {
  email: '',
  name: '',
  address: '',
  city: '',
  postal: '',
  country: 'United States of Vibes',
  card: '',
  expiry: '',
  cvc: '',
}

function mockOrderId(): string {
  const seg = () => Math.random().toString(36).slice(2, 6).toUpperCase()
  return `VB-${seg()}-${seg()}`
}

export default function CheckoutPage() {
  const { lines, subtotal, count, clear } = useCart()
  const [form, setForm] = useState<CheckoutForm>(EMPTY)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const shipping = 0
  const tax = 0
  const total = subtotal + shipping + tax

  function update<K extends keyof CheckoutForm>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      setOrderId(mockOrderId())
      clear()
      setSubmitting(false)
    }, 700)
  }

  if (orderId) {
    return (
      <section className="wrap">
        <div className="order-confirmation" style={{ marginTop: 'clamp(40px,7vw,80px)' }}>
          <div className="ok-mark" aria-hidden>
            ✓
          </div>
          <h1>Order hallucinated successfully.</h1>
          <p className="muted" style={{ maxWidth: '52ch', margin: '14px auto 0' }}>
            Your mock order has been recorded in the latent space between your browser and your
            imagination. No payment was processed. No cotton was harvested. No POD provider was
            notified. A founder somewhere felt a small, unexplained burst of confidence.
          </p>
          <div className="order-id">order id: {orderId}</div>

          <pre className="order-fake">{`┌─ mock fulfillment log ──────────────────────────────┐
│  status:    hallucinated                            │
│  payment:   declined by reality (not by us)         │
│  pod:       not contacted                           │
│  shopify:   draft not created                       │
│  tracking:  https://vibebros.supply/track/${orderId}  │
│  eta:       when the vibes align                    │
│  next step: tell a coworker what you almost bought  │
└─────────────────────────────────────────────────────┘`}</pre>

          <div className="hero-cta" style={{ justifyContent: 'center', marginTop: 28 }}>
            <Link href="/shop" className="btn btn-primary">
              Keep shopping →
            </Link>
            <Link href="/" className="btn btn-ghost">
              Back home
            </Link>
          </div>
        </div>
      </section>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="empty-state">
        <pre className="ascii">{`       ┌──────────────────────────────────┐
       │  cannot checkout an empty cart.  │
       │  the pipeline has nothing to     │
       │  hallucinate.                    │
       └──────────────────────────────────┘`}</pre>
        <h1 style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 800 }}>Cart is empty.</h1>
        <p className="muted" style={{ maxWidth: '48ch', margin: '14px auto 28px' }}>
          Add something to the cart before attempting to not pay for it.
        </p>
        <Link href="/shop" className="btn btn-primary">
          Browse the catalog →
        </Link>
      </div>
    )
  }

  interface FieldOpts {
    type?: React.HTMLInputTypeAttribute
    placeholder?: string
    required?: boolean
    autoComplete?: React.HTMLInputAutoCompleteAttribute
  }

  const field = (key: keyof CheckoutForm, label: string, opts: FieldOpts = {}) => (
    <label className="form-field">
      <span>{label}</span>
      <input
        type={opts.type ?? 'text'}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        placeholder={opts.placeholder ?? ''}
        required={opts.required ?? true}
        autoComplete={opts.autoComplete ?? 'off'}
      />
    </label>
  )

  return (
    <section className="wrap checkout-shell">
      <form className="form-card" onSubmit={handleSubmit}>
        <div>
          <div className="section-eyebrow">checkout / mock</div>
          <h1 className="section-title" style={{ margin: '8px 0 0' }}>
            Where should we not ship it?
          </h1>
        </div>

        <fieldset
          style={{
            border: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <legend
            style={{
              padding: 0,
              marginBottom: 4,
              fontFamily: 'var(--mono)',
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--muted)',
            }}
          >
            contact
          </legend>
          {field('email', 'Email', {
            type: 'email',
            placeholder: 'you@vibes.dev',
            autoComplete: 'email',
          })}
        </fieldset>

        <fieldset
          style={{
            border: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <legend
            style={{
              padding: 0,
              marginBottom: 4,
              fontFamily: 'var(--mono)',
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--muted)',
            }}
          >
            shipping (we will not ship here)
          </legend>
          {field('name', 'Full name', { placeholder: 'Vibe Coder', autoComplete: 'name' })}
          {field('address', 'Address', { placeholder: '1 Infinite Loopback' })}
          <div className="form-row">
            {field('city', 'City', { placeholder: 'San Francisco (spiritually)' })}
            {field('postal', 'Postal code', { placeholder: '94102' })}
          </div>
          <label className="form-field">
            <span>Country</span>
            <select value={form.country} onChange={(e) => update('country', e.target.value)}>
              <option>United States of Vibes</option>
              <option>Cloudflare Workers</option>
              <option>Edge Runtime</option>
              <option>The Metaverse (RIP)</option>
              <option>Far, Far Backend</option>
              <option>YAML Republic</option>
            </select>
          </label>
        </fieldset>

        <fieldset
          style={{
            border: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <legend
            style={{
              padding: 0,
              marginBottom: 4,
              fontFamily: 'var(--mono)',
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--muted)',
            }}
          >
            payment (do not enter real details)
          </legend>
          {field('card', 'Card number', { placeholder: '4242 4242 4242 4242' })}
          <div className="form-row">
            {field('expiry', 'Expiry', { placeholder: '12/99' })}
            {field('cvc', 'CVC', { placeholder: '000' })}
          </div>
          <p className="form-help">
            This form is decorative. No card data is sent anywhere. If you typed a real number,
            please go outside and reconsider.
          </p>
        </fieldset>

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Hallucinating order…' : `Place mock order · ${formatCents(total)}`}
        </button>
      </form>

      <aside className="cart-summary">
        <h2>Your order ({count})</h2>
        <div className="cart-lines" style={{ background: 'var(--bg-2)', borderRadius: 12 }}>
          {lines.map((line) => (
            <div
              className="cart-line"
              key={line.key}
              style={{ gridTemplateColumns: '1fr auto', padding: '12px 14px' }}
            >
              <div>
                <div className="cart-line-title" style={{ fontSize: 14 }}>
                  {line.title}
                </div>
                <div className="cart-line-variant">
                  {line.color} · {line.size} × {line.qty}
                </div>
              </div>
              <div className="cart-line-price">{formatCents(line.lineTotal)}</div>
            </div>
          ))}
        </div>
        <div className="cart-summary-row">
          <span>Subtotal</span>
          <strong>{formatCents(subtotal)}</strong>
        </div>
        <div className="cart-summary-row">
          <span>Shipping</span>
          <strong>free</strong>
        </div>
        <div className="cart-summary-row">
          <span>Taxes</span>
          <strong>{formatCents(tax)}</strong>
        </div>
        <div className="cart-summary-total">
          <span>Total</span>
          <span>{formatCents(total)}</span>
        </div>
        <p className="cart-summary-note">
          By placing this order you acknowledge that nothing will happen, which is, frankly, the
          most authentic part of the experience.
        </p>
      </aside>
    </section>
  )
}
