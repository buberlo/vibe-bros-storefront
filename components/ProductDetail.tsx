'use client'

import { useState } from 'react'
import Link from 'next/link'

import { ProductMockup } from './ProductMockup'
import {
  ARCHETYPE_BY_ID,
  PRODUCT_TYPE_LABEL,
  formatPrice,
  priceFor,
  type Product,
} from '../lib/products'
import { useCart } from '../lib/cart'

interface ProductDetailProps {
  product: Product
}

const SWATCH: Record<string, string> = {
  Onyx: '#1a1d24',
  Bone: '#e8e4d8',
  Slate: '#4a5260',
  Clay: '#a87860',
  'Matte Black': '#16181d',
  'Off-White': '#ece8de',
  'LinkedIn Navy': '#0a66c2',
  Holographic: 'linear-gradient(135deg,#7c9cff,#ff4fd8,#3fb950,#f5c542)',
}

export function ProductDetail({ product }: ProductDetailProps) {
  const arch = ARCHETYPE_BY_ID[product.archetype]
  const { add } = useCart()

  const [size, setSize] = useState<string>(product.sizes[0] ?? 'M')
  const [color, setColor] = useState<string>(product.colors[0] ?? 'Onyx')
  const [qty, setQty] = useState<number>(1)
  const [justAdded, setJustAdded] = useState<boolean>(false)

  const unitPrice = priceFor(product, size)

  function handleAdd() {
    add({ slug: product.slug, size, color, qty })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1800)
  }

  return (
    <div className="product-detail">
      <div className="product-media">
        <ProductMockup product={product} color={color} />
      </div>

      <div className="product-info">
        <div className="product-info-archetype">
          <Link href={`/shop?archetype=${arch.id}`}>{arch.name}</Link>
          <span className="dot">·</span>
          <span>{PRODUCT_TYPE_LABEL[product.type]}</span>
          <span className="dot">·</span>
          <span>{product.drop}</span>
        </div>

        <h1 className="product-info-title">{product.title}</h1>

        <div className="product-info-slogan">{product.slogan}</div>

        <div className="product-info-price">{formatPrice(unitPrice)}</div>

        <p className="product-info-description">{product.description}</p>

        {product.back ? (
          <div className="product-info-back">
            <strong>Back of garment:</strong> {product.back}
          </div>
        ) : null}

        <div className="option-group">
          <div className="option-label">
            <span>Color</span>
            <span className="current">{color}</span>
          </div>
          <div className="option-row">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                className="option-swatch"
                aria-pressed={color === c}
                aria-label={c}
                title={c}
                onClick={() => setColor(c)}
                style={{
                  background: SWATCH[c] ?? '#1a1d24',
                  backgroundImage: SWATCH[c]?.startsWith('linear-gradient') ? SWATCH[c] : undefined,
                }}
              />
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-label">
            <span>Size</span>
            <span className="current">{size}</span>
          </div>
          <div className="option-row">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                className="option-chip"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-label">
            <span>Quantity</span>
            <span className="current">{qty}</span>
          </div>
          <div className="qty-row">
            <div className="qty-stepper">
              <button
                type="button"
                aria-label="decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="qty-value">{qty}</span>
              <button
                type="button"
                aria-label="increase quantity"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
              >
                +
              </button>
            </div>
            <span className="form-help">
              {formatPrice(unitPrice)} × {qty} = {formatPrice(unitPrice * qty)}
            </span>
          </div>
        </div>

        <div className="hero-cta" style={{ marginTop: 6 }}>
          <button type="button" className="btn btn-primary btn-block" onClick={handleAdd}>
            {justAdded ? 'Added to cart ✓' : `Add to cart · ${formatPrice(unitPrice * qty)}`}
          </button>
          <Link href="/cart" className="btn btn-ghost btn-block">
            View cart
          </Link>
        </div>

        <p className="form-help">
          Mock checkout. No payment, no fulfillment, no regrets. Orders are hallucinated client-side
          and never leave your browser.
        </p>
      </div>
    </div>
  )
}
