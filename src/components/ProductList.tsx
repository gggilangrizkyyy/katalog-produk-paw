/*
 * ProductList.tsx
 * -----------------------------------------------------------------------------
 * Bagian katalog: judul, kontrol pencarian/filter/urutan, lalu grid produk.
 * Di sinilah list rendering dengan map() dan key unik dipraktikkan.
 */

import type { Category, Product, SortOption } from '../types'
import { Button } from './Button'
import { CategoryFilter, type CategoryFilterValue } from './CategoryFilter'
import { ProductCard } from './ProductCard'
import { SearchBar } from './SearchBar'
import { SortSelect } from './SortSelect'

interface ProductListProps {
  products: Product[]
  totalCount: number
  searchQuery: string
  onSearchChange: (value: string) => void
  categories: Category[]
  selectedCategory: CategoryFilterValue
  onCategoryChange: (value: CategoryFilterValue) => void
  sortBy: SortOption
  onSortChange: (value: SortOption) => void
  onReset: () => void
  favorites: number[]
  onToggleFavorite: (id: number) => void
  onOpenDetail: (product: Product) => void
}

// PROPS: daftar produk yang sudah difilter dari App, ditambah nilai kontrol
// dan callback-nya. ProductList hanya menampilkan, tidak mengubah data.
export function ProductList({
  products,
  totalCount,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onReset,
  favorites,
  onToggleFavorite,
  onOpenDetail,
}: ProductListProps) {
  const isFiltered = searchQuery.trim() !== '' || selectedCategory !== 'all'
  const showingAll = products.length === totalCount

  return (
    <section id="katalog" className="catalog">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title">Katalog produk</h2>
            <p className="section-lead" aria-live="polite">
              {showingAll
                ? `${totalCount} produk dari 6 kategori, dengan harga dalam rupiah.`
                : `${products.length} dari ${totalCount} produk cocok dengan pilihanmu.`}
            </p>
          </div>
          <p className="section-note">Data lokal &middot; tanpa server</p>
        </div>

        {/* Kontrol katalog: pencarian, kategori, dan urutan. */}
        <div className="catalog-toolbar">
          <SearchBar value={searchQuery} onChange={onSearchChange} />

          <div className="catalog-toolbar-row">
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={onCategoryChange}
            />
            <SortSelect value={sortBy} onChange={onSortChange} />
          </div>
        </div>

        {/* CONDITIONAL RENDERING: grid jika ada hasil, empty state jika tidak. */}
        {products.length > 0 ? (
          // LIST RENDERING: map() menghasilkan satu ProductCard per produk.
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty" role="status">
            <p className="catalog-empty-title">Produk tidak ditemukan</p>
            <p className="catalog-empty-text">
              Tidak ada produk yang cocok dengan
              {searchQuery.trim() !== '' ? ` kata kunci "${searchQuery.trim()}"` : ''}
              {searchQuery.trim() !== '' && selectedCategory !== 'all' ? ' di ' : ''}
              {selectedCategory !== 'all' ? `kategori ${selectedCategory}` : ''}.
              Coba kata kunci lain atau pilih kategori Semua.
            </p>
            {isFiltered && (
              <Button variant="secondary" onClick={onReset}>
                Reset pencarian &amp; filter
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
