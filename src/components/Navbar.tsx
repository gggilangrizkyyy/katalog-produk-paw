/*
 * Navbar.tsx
 * -----------------------------------------------------------------------------
 * Navigasi utama: merek, tautan bagian, penghitung favorit, dan tombol
 * kembali ke portofolio.
 */

import { HeartIcon } from './HeartIcon'

interface NavbarProps {
  portfolioUrl: string
  favoriteCount: number
}

// PROPS:
// - portfolioUrl  : alamat website portofolio
// - favoriteCount : jumlah produk favorit, ditampilkan sebagai counter
export function Navbar({ portfolioUrl, favoriteCount }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#beranda" aria-label="Katalog Produk, kembali ke beranda">
          <span className="brand-mark" aria-hidden="true">
            KP
          </span>
          <span className="brand-text">
            <strong>Katalog Produk</strong>
            <small>Gadget &amp; aksesori</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          <a href="#beranda">Beranda</a>
          <a href="#katalog">Katalog</a>
          <a href="#tentang">Tentang</a>

          {/* Favorit: jumlahnya berasal dari state App lewat props. */}
          <a
            className="nav-favorites"
            href="#katalog"
            aria-label={`Favorit: ${favoriteCount} produk`}
          >
            <HeartIcon filled={favoriteCount > 0} />
            <span>Favorit</span>
            <span className="nav-fav-count" aria-live="polite">
              {favoriteCount}
            </span>
          </a>
        </nav>

        <a
          className="btn btn-secondary btn-sm nav-portfolio"
          href={portfolioUrl}
          target="_blank"
          rel="noreferrer"
        >
          Portofolio
        </a>
      </div>
    </header>
  )
}
