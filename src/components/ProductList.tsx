/*
 * ProductList.tsx
 * -----------------------------------------------------------------------------
 * Menampilkan seluruh produk dalam grid.
 * Di sinilah list rendering dengan map() dan key unik dipraktikkan.
 */

import type { Product } from '../types'
import { ProductCard } from './ProductCard'

interface ProductListProps {
  products: Product[]
}

// PROPS: menerima array products dari App, lalu meneruskan satu product
// ke masing-masing ProductCard.
export function ProductList({ products }: ProductListProps) {
  return (
    <section id="katalog" className="catalog">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Katalog produk</h2>
            <p className="section-lead">
              {products.length} produk dari 6 kategori, dengan harga dalam rupiah.
            </p>
          </div>
          <p className="section-note">Data lokal &middot; tanpa server</p>
        </div>

        {/* LIST RENDERING: map() menghasilkan satu ProductCard per produk. */}
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
