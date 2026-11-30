# Katalog Produk — Gadget & Aksesori

Aplikasi katalog produk sederhana berbasis **React + Vite + TypeScript** untuk tugas
Pertemuan 7 mata kuliah **Pengembangan Aplikasi Web**. Menampilkan 12 produk gadget
dan aksesori dengan pencarian, filter kategori, pengurutan, favorit, dan modal detail.

Dibuat oleh **Gilang Rizky Ramadhan** — NIM **1247050049**.

- **Repository:** https://github.com/gggilangrizkyyy/katalog-produk-paw
- **Demo:** https://katalog-produk-paw.vercel.app
- **Penjelasan konsep React:** [PENJELASAN.md](PENJELASAN.md)

## Fitur

1. **Pencarian produk** — mencocokkan nama, deskripsi, dan kategori.
2. **Filter kategori** — Semua, Audio, Keyboard & Mouse, Aksesori, Wearable,
   Display & Kamera, Penyimpanan.
3. **Urutkan produk** — urutan awal, harga terendah, harga tertinggi, rating tertinggi.
4. **Favorit** — simpan produk lewat tombol hati, dengan counter di navbar.
5. **Modal detail** — gambar, kategori, stok, rating, deskripsi, dan harga; bisa
   ditutup dengan tombol, klik latar, atau `Escape`.
6. **Empty state** — tampil saat pencarian/filter tidak menemukan produk, lengkap
   dengan tombol reset.
7. **Responsif** — grid 1 kolom di ponsel, 2–4 kolom di desktop.

## Teknologi

- React 19
- Vite 8
- TypeScript
- CSS biasa (tanpa framework CSS)
- Oxlint untuk linting

## Menjalankan proyek

Prasyarat: **Node.js 18+** dan npm.

```bash
# 1. Masuk ke folder proyek
cd katalog-produk

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

Perintah lain:

```bash
npm run build     # build produksi ke folder dist/
npm run preview   # melihat hasil build lokal
npm run lint      # memeriksa kode dengan Oxlint
```

## Tampilan

| Desktop | Mobile |
| --- | --- |
| <img src="docs/screenshots/desktop-beranda.png" alt="Beranda katalog di desktop" width="660" /> | <img src="docs/screenshots/mobile-beranda.png" alt="Beranda katalog di mobile" width="250" /> |

Screenshot lain ada di folder [`docs/screenshots`](docs/screenshots):

- `desktop-katalog.png` — grid produk di desktop
- `desktop-modal.png` — modal detail produk
- `desktop-penuh.png` — halaman penuh desktop
- `mobile-katalog.png` — grid produk di mobile
- `mobile-modal.png` — modal detail di mobile
- `mobile-empty.png` — empty state pencarian

## Struktur folder

```text
katalog-produk/
├─ public/
│  ├─ favicon.svg
│  └─ images/            # 12 ilustrasi produk berformat SVG
├─ src/
│  ├─ components/        # komponen UI yang bisa dipakai ulang
│  ├─ data/
│  │  └─ products.ts     # data 12 produk + daftar kategori
│  ├─ utils/
│  │  └─ format.ts       # formatter harga rupiah
│  ├─ App.tsx            # state utama + penyusunan halaman
│  ├─ index.css          # seluruh style dan media query
│  ├─ main.tsx           # entry point React
│  └─ types.ts           # tipe Category, SortOption, Product
├─ index.html
└─ package.json
```

## Daftar komponen

| Komponen | File | Fungsi | Reusable |
| --- | --- | --- | --- |
| `Button` | `src/components/Button.tsx` | Tombol dengan prop `variant` dan `size` | Ya |
| `Badge` | `src/components/Badge.tsx` | Label kategori/status dengan prop `tone` | Ya |
| `HeartIcon` | `src/components/HeartIcon.tsx` | Ikon hati dengan prop `filled` | Ya |
| `Navbar` | `src/components/Navbar.tsx` | Navigasi, counter favorit, tautan portofolio | Tidak |
| `Hero` | `src/components/Hero.tsx` | Pembuka: judul, nama, NIM, tombol jelajah | Tidak |
| `SearchBar` | `src/components/SearchBar.tsx` | Input pencarian dengan callback `onChange` | Ya |
| `CategoryFilter` | `src/components/CategoryFilter.tsx` | Chip filter kategori dengan callback `onSelect` | Ya |
| `SortSelect` | `src/components/SortSelect.tsx` | Dropdown urutan dengan callback `onChange` | Ya |
| `ProductCard` | `src/components/ProductCard.tsx` | Kartu satu produk, tombol favorit, tombol detail | Ya |
| `ProductList` | `src/components/ProductList.tsx` | Toolbar katalog, grid produk, empty state | Tidak |
| `ProductDetail` | `src/components/ProductDetail.tsx` | Modal detail produk | Tidak |
| `About` | `src/components/About.tsx` | Penjelasan aplikasi dan tautan | Tidak |
| `Footer` | `src/components/Footer.tsx` | Identitas pembuat dan tautan | Tidak |

## Konsep React yang diterapkan

- **Komponen** — 13 komponen, masing-masing berada di file terpisah.
- **Props** — data dan callback dikirim dari `App` ke komponen anak, misalnya
  `ProductCard` menerima `product` dan `onToggleFavorite`.
- **State (`useState`)** — `searchQuery`, `selectedCategory`, `sortBy`,
  `favorites`, dan `selectedProduct` disimpan di `App.tsx`.
- **Derived state (`useMemo`)** — daftar produk difilter dan diurutkan ulang hanya
  ketika pencarian, kategori, atau urutan berubah.
- **Event handling** — `onChange`, `onClick`, `onSelect`, dan keydown `Escape`.
- **Conditional rendering** — empty state, badge stok, tombol hapus pencarian,
  dan modal yang hanya muncul saat ada produk dipilih.
- **List rendering** — `products.map()` dengan `key={product.id}` yang unik.

## Data dan gambar

Semua data produk berada di `src/data/products.ts` sebagai array lokal, tanpa
server atau database. Gambar produk adalah ilustrasi SVG lokal di
`public/images/`, sehingga aplikasi tidak bergantung pada gambar dari internet.

## Deployment

Proyek ini disiapkan untuk Vercel sebagai proyek terpisah:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
