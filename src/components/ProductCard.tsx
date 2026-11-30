/*
 * ProductCard.tsx
 * -----------------------------------------------------------------------------
 * Kartu untuk satu produk. Komponen ini dipakai berulang oleh ProductList,
 * sehingga wajib punya `key` unik saat dirender dengan map().
 */

import type { Product } from '../types'
import { formatRupiah } from '../utils/format'
import { Badge } from './Badge'

interface ProductCardProps {
  product: Product
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  )
}

// PROPS: product dikirim dari ProductList (parent) ke ProductCard (child).
export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={`Ilustrasi ${product.name}`} loading="lazy" />
      </div>

      <div className="product-body">
        <div className="product-topline">
          <Badge tone="accent">{product.category}</Badge>
          <span
            className="product-rating"
            aria-label={`Rating ${product.rating} dari 5`}
          >
            <StarIcon />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <p className="product-price">{formatRupiah(product.price)}</p>

          {/* CONDITIONAL RENDERING: warna dan teks badge mengikuti stok. */}
          <Badge tone={product.inStock ? 'success' : 'danger'}>
            {product.inStock ? 'Tersedia' : 'Stok habis'}
          </Badge>
        </div>
      </div>
    </article>
  )
}
