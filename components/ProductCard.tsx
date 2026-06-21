import Link from 'next/link'

import {
  ARCHETYPE_BY_ID,
  PRODUCT_TYPE_LABEL,
  formatPrice,
  priceFor,
  type Product,
} from '../lib/products'
import { ProductMockup } from './ProductMockup'

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product }: ProductCardProps) {
  const arch = ARCHETYPE_BY_ID[product.archetype]
  const fromPrice = formatPrice(priceFor(product, product.sizes[0] ?? 'M'))

  return (
    <Link href={`/product/${product.slug}`} className="product-card">
      <div className="product-card-media">
        <ProductMockup product={product} />
        <span className="product-card-badge">{arch.glyph}</span>
      </div>
      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-archetype">{arch.name}</span>
          <span className="product-card-type">{PRODUCT_TYPE_LABEL[product.type]}</span>
        </div>
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-slogan">{product.slogan}</p>
        <div className="product-card-foot">
          <span className="product-card-price">from {fromPrice}</span>
          <span className="product-card-cta">inspect →</span>
        </div>
      </div>
    </Link>
  )
}
