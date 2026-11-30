/*
 * About.tsx
 * -----------------------------------------------------------------------------
 * Bagian penutup berisi penjelasan singkat aplikasi dan tautan penting.
 */

interface AboutProps {
  name: string
  nim: string
  portfolioUrl: string
  githubUrl: string
}

// PROPS: nama, NIM, dan dua URL dikirim dari App.
export function About({ name, nim, portfolioUrl, githubUrl }: AboutProps) {
  return (
    <section id="tentang" className="about">
      <div className="container about-inner">
        <div>
          <h2 className="about-title">Tentang katalog ini</h2>
        </div>

        <div className="about-body">
          <p className="about-text">
            Katalog Produk adalah aplikasi React untuk menampilkan daftar gadget
            dan aksesori. Aplikasi ini dibuat oleh <strong>{name}</strong> (NIM{' '}
            <strong>{nim}</strong>) untuk tugas Pertemuan 7 mata kuliah
            Pengembangan Aplikasi Web.
          </p>
          <p className="about-text">
            Semua data produk disimpan sebagai array lokal di dalam kode, tanpa
            server dan tanpa database. Tampilan dibuat dengan CSS biasa dan
            mengikuti tema biru tua website portofolio.
          </p>
          <p className="about-stack">
            React &middot; Vite &middot; TypeScript &middot; CSS
          </p>

          <div className="about-links">
            <a
              className="btn btn-primary"
              href={portfolioUrl}
              target="_blank"
              rel="noreferrer"
            >
              Kunjungi portofolio
            </a>
            <a
              className="btn btn-secondary"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              Lihat GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
