/*
 * App.tsx
 * -----------------------------------------------------------------------------
 * Komponen akar aplikasi. App menyimpan data identitas dan daftar produk,
 * lalu mengirimkannya ke komponen anak lewat props.
 */

import { About } from './components/About'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProductList } from './components/ProductList'
import { PRODUCTS } from './data/products'

// DATA KONSTAN: dipakai di beberapa komponen agar tidak ditulis berulang.
const NAME = 'Gilang Rizky Ramadhan'
const NIM = '1247050049'
const YEAR = 2026
const PORTFOLIO_URL = 'https://portofolio-gilang-iota.vercel.app/'
const GITHUB_URL = 'https://github.com/gggilangrizkyyy'

// COMPONENT: App adalah induk yang menyusun seluruh halaman.
function App() {
  // EVENT HANDLING: tombol di Hero memanggil fungsi ini untuk scroll ke katalog.
  function scrollToCatalog() {
    document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar portfolioUrl={PORTFOLIO_URL} />

      <main>
        <Hero
          name={NAME}
          nim={NIM}
          productCount={PRODUCTS.length}
          onExplore={scrollToCatalog}
        />

        <ProductList products={PRODUCTS} />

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
    </>
  )
}

export default App
