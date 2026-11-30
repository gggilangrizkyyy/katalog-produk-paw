/*
 * ProductCard.tsx
 * -----------------------------------------------------------------------------
 * Kartu untuk satu produk. Komponen ini dipakai berulang oleh ProductList,
 * sehingga wajib punya `key` unik saat dirender dengan map().
 */

import type { Product } from '../types'
import { formatRupiah } from '../utils/format'
import { Badge } from './Badge'
import { Button } from './Button'
import { HeartIcon } from './HeartIcon'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onOpenDetail: (product: Product) => void
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  )
}

// PROPS:
// - product         : data satu produk dari ProductList (parent)
// - isFavorite      : apakah produk ini sudah disimpan
// - onToggleFavorite: callback untuk menambah/menghapus favorit
// - onOpenDetail    : callback untuk membuka modal detail
export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={`Ilustrasi ${product.name}`} loading="lazy" />

        {/* EVENT HANDLING + CONDITIONAL STYLE: tombol hati mengubah status favorit. */}
        <button
          type="button"
          className={isFavorite ? 'favorite-btn is-active' : 'favorite-btn'}
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Hapus ${product.name} dari favorit`
              : `Simpan ${product.name} ke favorit`
          }
        >
          <HeartIcon filled={isFavorite} size={18} />
        </button>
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

        <Button
          variant="secondary"
          size="sm"
          className="product-detail-btn"
          onClick={() => onOpenDetail(product)}
        >
          Lihat detail
        </Button>
      </div>
    </article>
  )
}
