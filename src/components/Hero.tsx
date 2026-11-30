/*
 * Hero.tsx
 * -----------------------------------------------------------------------------
 * Bagian pembuka: judul, nama, NIM, ringkasan katalog, dan tombol aksi.
 */

import { Button } from './Button'

interface HeroProps {
  name: string
  nim: string
  productCount: number
  onExplore: () => void
}

// PROPS:
// - name, nim, productCount : data dari App (parent)
// - onExplore               : callback dari App saat tombol diklik
export function Hero({ name, nim, productCount, onExplore }: HeroProps) {
  return (
    <section id="beranda" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">Katalog Produk</h1>
          <p className="hero-meta">
            {name} &middot; NIM {nim}
          </p>
          <p className="hero-text">
            {productCount} produk gadget dan aksesori pilihan. Cari, filter, dan
            simpan favorit langsung dari browser.
          </p>

          <div className="hero-actions">
            {/* EVENT HANDLING: klik tombol memanggil onExplore dari App. */}
            <Button onClick={onExplore}>Jelajahi katalog</Button>
            <a className="hero-link" href="#tentang">
              Tentang katalog
            </a>
          </div>
        </div>

        <div className="hero-mosaic" aria-hidden="true">
          <div className="hero-tile">
            <img src="/images/keyboard.svg" alt="" />
          </div>
          <div className="hero-tile">
            <img src="/images/tws.svg" alt="" />
          </div>
          <div className="hero-tile hero-tile-navy">
            <strong>{productCount}</strong>
            <span>
              produk pilihan
              <br />
              dalam 6 kategori
            </span>
          </div>
          <div className="hero-tile">
            <img src="/images/monitor.svg" alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}
