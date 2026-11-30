/*
 * ProductDetail.tsx
 * -----------------------------------------------------------------------------
 * Modal detail produk. Hanya dirender saat ada produk yang dipilih, dan bisa
 * ditutup lewat tombol, klik latar gelap, atau tombol Escape.
 */

import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import type { Product } from '../types'
import { formatRupiah } from '../utils/format'
import { Badge } from './Badge'
import { Button } from './Button'
import { HeartIcon } from './HeartIcon'

interface ProductDetailProps {
  product: Product | null
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onClose: () => void
}

// PROPS:
// - product         : produk yang dibuka, atau null jika modal tertutup
// - isFavorite      : status favorit produk tersebut
// - onToggleFavorite: callback untuk menambah/menghapus favorit
// - onClose         : callback untuk menutup modal
export function ProductDetail({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
}: ProductDetailProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // EFFECT: saat modal terbuka, kunci scroll halaman dan dengarkan Escape.
  useEffect(() => {
    if (!product) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  // CONDITIONAL RENDERING: tidak ada produk terpilih = tidak ada modal.
  if (!product) return null

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    // Hanya tutup jika yang diklik adalah latar, bukan isi modal.
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Tutup detail produk"
        >
          &times;
        </button>

        <div className="modal-media">
          <img src={product.image} alt={`Ilustrasi ${product.name}`} />
        </div>

        <div className="modal-body">
          <div className="modal-badges">
            <Badge tone="accent">{product.category}</Badge>
            <Badge tone={product.inStock ? 'success' : 'danger'}>
              {product.inStock ? 'Tersedia' : 'Stok habis'}
            </Badge>
          </div>

          <h2 id="product-detail-title" className="modal-title">
            {product.name}
          </h2>

          <p className="modal-rating" aria-label={`Rating ${product.rating} dari 5`}>
            &#9733; {product.rating.toFixed(1)} / 5
          </p>

          <p className="modal-description">{product.description}</p>

          <p className="modal-price">{formatRupiah(product.price)}</p>

          <div className="modal-actions">
            <Button
              variant={isFavorite ? 'secondary' : 'primary'}
              onClick={() => onToggleFavorite(product.id)}
            >
              <HeartIcon filled={isFavorite} />
              {isFavorite ? 'Tersimpan di favorit' : 'Simpan ke favorit'}
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Tutup
            </Button>
          </div>

          <p className="modal-note">
            Data produk contoh untuk tugas Katalog Produk React.
          </p>
        </div>
      </div>
    </div>
  )
}
