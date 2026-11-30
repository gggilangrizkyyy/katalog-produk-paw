/*
 * Navbar.tsx
 * -----------------------------------------------------------------------------
 * Navigasi utama: merek, tautan bagian, dan tombol kembali ke portofolio.
 */

interface NavbarProps {
  portfolioUrl: string
}

// PROPS: portfolioUrl dikirim dari App supaya alamat website tidak ditulis ulang.
export function Navbar({ portfolioUrl }: NavbarProps) {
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
