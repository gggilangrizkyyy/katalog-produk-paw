/*
 * Footer.tsx
 * -----------------------------------------------------------------------------
 * Penutup halaman: nama, NIM, tahun, dan tautan.
 */

interface FooterProps {
  name: string
  nim: string
  year: number
  portfolioUrl: string
  githubUrl: string
}

// PROPS: semua data identitas dan tautan dikirim dari App.
export function Footer({
  name,
  nim,
  year,
  portfolioUrl,
  githubUrl,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div>
            <p className="footer-name">{name}</p>
            <p className="footer-meta">NIM {nim} &middot; Teknik Informatika</p>
          </div>
          <p className="footer-note">Katalog Produk &middot; Tugas Pertemuan 7</p>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {name}. Dibuat dengan React, Vite, dan TypeScript.
          </p>
          <div className="footer-links">
            <a href={portfolioUrl} target="_blank" rel="noreferrer">
              Portofolio
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
