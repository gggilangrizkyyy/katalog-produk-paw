/*
 * App.tsx
 * -----------------------------------------------------------------------------
 * Komponen akar aplikasi. App menyimpan state pencarian, kategori, dan urutan,
 * lalu menghitung daftar produk yang ditampilkan sebelum dikirim ke ProductList.
 */

import { useCallback, useMemo, useState } from 'react'
import { About } from './components/About'
import type { CategoryFilterValue } from './components/CategoryFilter'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProductDetail } from './components/ProductDetail'
import { ProductList } from './components/ProductList'
import { CATEGORIES, PRODUCTS } from './data/products'
import type { Product, SortOption } from './types'

// DATA KONSTAN: dipakai di beberapa komponen agar tidak ditulis berulang.
const NAME = 'Gilang Rizky Ramadhan'
const NIM = '1247050049'
const YEAR = 2026
const PORTFOLIO_URL = 'https://portofolio-gilang-iota.vercel.app/'
const GITHUB_URL = 'https://github.com/gggilangrizkyyy'

// COMPONENT: App adalah induk yang menyusun seluruh halaman.
function App() {
  // STATE: tiga nilai yang mengatur produk mana yang tampil.
  // 1. Kata kunci pencarian.
  const [searchQuery, setSearchQuery] = useState('')
  // 2. Kategori aktif ('all' berarti semua kategori).
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>('all')
  // 3. Pilihan urutan.
  const [sortBy, setSortBy] = useState<SortOption>('default')
  // 4. ID produk yang disimpan sebagai favorit.
  const [favorites, setFavorites] = useState<number[]>([])
  // 5. Produk yang sedang dibuka di modal detail (null = modal tertutup).
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // DERIVED STATE: daftar produk dihitung ulang hanya saat filter berubah.
  // useMemo mencegah perhitungan ulang yang tidak perlu ketika App render
  // karena hal lain.
  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const filtered = PRODUCTS.filter((product) => {
      // Pencarian mencocokkan nama, deskripsi, dan kategori.
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory

      return matchesQuery && matchesCategory
    })

    // Sort menyalin array dulu agar data asli PRODUCTS tidak berubah.
    const sorted = [...filtered]

    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating)
    }

    return sorted
  }, [searchQuery, selectedCategory, sortBy])

  // EVENT HANDLING: tambah produk ke favorit, atau hapus jika sudah ada.
  // useCallback menjaga fungsi tetap sama agar effect di modal tidak berulang.
  const toggleFavorite = useCallback((id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    )
  }, [])

  // EVENT HANDLING: buka dan tutup modal detail.
  const openDetail = useCallback((product: Product) => {
    setSelectedProduct(product)
  }, [])

  const closeDetail = useCallback(() => {
    setSelectedProduct(null)
  }, [])

  // EVENT HANDLING: tombol reset mengembalikan semua kontrol ke awal.
  function resetFilters() {
    setSearchQuery('')
    setSelectedCategory('all')
    setSortBy('default')
  }

  // EVENT HANDLING: tombol di Hero memanggil fungsi ini untuk scroll ke katalog.
  function scrollToCatalog() {
    document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar portfolioUrl={PORTFOLIO_URL} favoriteCount={favorites.length} />

      <main>
        <Hero
          name={NAME}
          nim={NIM}
          productCount={PRODUCTS.length}
          onExplore={scrollToCatalog}
        />

        <ProductList
          products={visibleProducts}
          totalCount={PRODUCTS.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onReset={resetFilters}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenDetail={openDetail}
        />

        <About
          name={NAME}
          nim={NIM}
          portfolioUrl={PORTFOLIO_URL}
          githubUrl={GITHUB_URL}
        />
      </main>

      <Footer
        name={NAME}
        nim={NIM}
        year={YEAR}
        portfolioUrl={PORTFOLIO_URL}
        githubUrl={GITHUB_URL}
      />

      {/* Modal detail selalu ada di App, isinya mengikuti selectedProduct. */}
      <ProductDetail
        product={selectedProduct}
        isFavorite={
          selectedProduct !== null && favorites.includes(selectedProduct.id)
        }
        onToggleFavorite={toggleFavorite}
        onClose={closeDetail}
      />
    </>
  )
}

export default App
