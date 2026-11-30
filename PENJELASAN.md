# Penjelasan Tugas Pertemuan 7 — Katalog Produk React

**Mata kuliah:** Pengembangan Aplikasi Web
**Nama:** Gilang Rizky Ramadhan
**NIM:** 1247050049

- **Aplikasi (live):** https://katalog-produk-paw.vercel.app
- **Repository:** https://github.com/gggilangrizkyyy/katalog-produk-paw
- **Portofolio:** https://portofolio-gilang-iota.vercel.app/#tugas

Dokumen ini menjelaskan bagaimana konsep React dipraktikkan di aplikasi. Semua contoh kode di bawah **diambil persis dari source code** proyek ini.

---

## 1. Komponen dan file-nya

Aplikasi ini punya **13 komponen UI**, masing-masing berada di file tersendiri di folder `src/components/`. Satu komponen (`App`) berada di `src/App.tsx` sebagai komponen akar.

| No | Komponen | File | Fungsi | Bisa dipakai ulang |
| --- | --- | --- | --- | --- |
| 1 | `Button` | `src/components/Button.tsx` | Tombol dengan variasi `variant` dan `size` | Ya — dipakai di `ProductCard`, `ProductDetail`, `ProductList` |
| 2 | `Badge` | `src/components/Badge.tsx` | Label kategori dan status stok | Ya — dipakai di `ProductCard` dan `ProductDetail` |
| 3 | `HeartIcon` | `src/components/HeartIcon.tsx` | Ikon hati, bisa kosong/terisi lewat `filled` | Ya — dipakai di `Navbar`, `ProductCard`, `ProductDetail` |
| 4 | `Navbar` | `src/components/Navbar.tsx` | Navigasi, counter favorit, tautan portofolio | Khusus halaman ini |
| 5 | `Hero` | `src/components/Hero.tsx` | Judul, nama, NIM, tombol “Jelajahi katalog” | Khusus halaman ini |
| 6 | `SearchBar` | `src/components/SearchBar.tsx` | Input pencarian + tombol hapus teks | Ya — menerima `value` dan `onChange` |
| 7 | `CategoryFilter` | `src/components/CategoryFilter.tsx` | Chip kategori yang bisa dipilih | Ya — menerima daftar kategori dan callback |
| 8 | `SortSelect` | `src/components/SortSelect.tsx` | Dropdown urutan produk | Ya — menerima `value` dan `onChange` |
| 9 | `ProductCard` | `src/components/ProductCard.tsx` | Kartu satu produk + favorit + tombol detail | Ya — dirender berulang dengan `map()` |
| 10 | `ProductList` | `src/components/ProductList.tsx` | Toolbar, grid produk, dan empty state | Khusus halaman ini |
| 11 | `ProductDetail` | `src/components/ProductDetail.tsx` | Modal detail produk | Khusus halaman ini |
| 12 | `About` | `src/components/About.tsx` | Penjelasan aplikasi dan tautan | Khusus halaman ini |
| 13 | `Footer` | `src/components/Footer.tsx` | Identitas pembuat, NIM, tahun, tautan | Khusus halaman ini |

Struktur hubungannya:

```text
App (state utama)
├─ Navbar          ← favoriteCount
├─ Hero            ← name, nim, onExplore
├─ ProductList     ← products (hasil filter), semua callback
│  ├─ SearchBar
│  ├─ CategoryFilter
│  ├─ SortSelect
│  └─ ProductCard (×12) ← product, isFavorite, onToggleFavorite, onOpenDetail
├─ About
├─ Footer
└─ ProductDetail   ← product yang sedang dipilih
```

---

## 2. Props: cara komponen berbagi data

**Props** adalah data yang dikirim dari komponen induk ke komponen anak. Di aplikasi ini, `App` menyimpan semua state lalu mengirimkannya ke bawah. Anak tidak pernah mengubah state induk secara langsung — mereka memanggil **callback** yang dikirim induk.

### Contoh nyata: `App` → `ProductList` → `ProductCard`

Dari `src/App.tsx`:

```tsx
// PROPS: App mengirim data dan callback ke ProductList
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
```

Lalu `ProductList` meneruskan sebagian props itu ke setiap `ProductCard` (`src/components/ProductList.tsx`):

```tsx
// PROPS + LIST RENDERING: satu produk = satu kartu
{products.map((product) => (
  <ProductCard
    key={product.id}
    product={product}
    isFavorite={favorites.includes(product.id)}
    onToggleFavorite={onToggleFavorite}
    onOpenDetail={onOpenDetail}
  />
))}
```

Di `ProductCard`, props diterima lewat interface TypeScript (`src/components/ProductCard.tsx`):

```tsx
// PROPS:
// - product         : data satu produk dari ProductList (parent)
// - isFavorite      : apakah produk ini sudah disimpan
// - onToggleFavorite: callback untuk menambah/menghapus favorit
// - onOpenDetail    : callback untuk membuka modal detail
export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
}: ProductCardProps) {
```

```tsx
interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onOpenDetail: (product: Product) => void
}
```

**Penjelasan alurnya:**

1. `App` punya `favorites` (array berisi id produk).
2. `ProductList` menghitung `isFavorite` untuk tiap produk dengan `favorites.includes(product.id)`.
3. `ProductCard` menampilkan hati terisi jika `isFavorite = true`.
4. Saat hati diklik, `ProductCard` memanggil `onToggleFavorite(product.id)`.
5. Callback itu berasal dari `App`, jadi `App` yang mengubah state — lalu tampilan otomatis diperbarui.

### ContohProps dengan nilai berbeda

`Button` menunjukkan bahwa satu komponen bisa dipakai dengan prop berbeda-beda:

```tsx
// Di ProductDetail: warna menyesuaikan status favorit
<Button
  variant={isFavorite ? 'secondary' : 'primary'}
  onClick={() => onToggleFavorite(product.id)}
>
```

```tsx
// Di ProductList: tombol reset memakai variant secondary
<Button variant="secondary" onClick={onReset}>
  Reset pencarian &amp; filter
</Button>
```

---

## 3. State dengan `useState`

Seluruh state utama ada di `src/App.tsx`. Kelima state di bawah diubah lewat fungsi setter masing-masing.

| State | Tipe | Nilai awal | Fungsi |
| --- | --- | --- | --- |
| `searchQuery` | `string` | `''` | Menyimpan kata kunci pencarian |
| `selectedCategory` | `'all' \| Category` | `'all'` | Menyimpan kategori yang dipilih |
| `sortBy` | `SortOption` | `'default'` | Menyimpan pilihan urutan |
| `favorites` | `number[]` | `[]` | Menyimpan id produk favorit |
| `selectedProduct` | `Product \| null` | `null` | Menyimpan produk yang dibuka di modal |

Kode aslinya:

```tsx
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
```

### State turunan (derived state) dengan `useMemo`

Daftar produk yang ditampilkan **tidak disimpan sebagai state terpisah**, tetapi dihitung dari tiga state di atas. `useMemo` membuat perhitungan ini hanya dijalankan ulang jika `searchQuery`, `selectedCategory`, atau `sortBy` berubah.

```tsx
// DERIVED STATE: daftar produk dihitung ulang hanya saat filter berubah.
const visibleProducts = useMemo(() => {
  const query = searchQuery.trim().toLowerCase()

  const filtered = PRODUCTS.filter((product) => {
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
```

---

## 4. Event handling

Semua interaksi pengguna ditangani oleh fungsi handler. Berikut daftar lengkapnya:

| Interaksi | Handler | File | Hasil |
| --- | --- | --- | --- |
| Mengetik di kolom cari | `handleChange` | `SearchBar.tsx` | Memanggil `onChange` → `setSearchQuery` |
| Klik chip kategori | arrow `onClick` | `CategoryFilter.tsx` | Memanggil `onSelect` → `setSelectedCategory` |
| Memilih urutan | `handleChange` | `SortSelect.tsx` | Memanggil `onChange` → `setSortBy` |
| Klik tombol hati kartu | arrow `onClick` | `ProductCard.tsx` | Memanggil `onToggleFavorite(id)` |
| Klik “Lihat detail” | arrow `onClick` | `ProductCard.tsx` | Memanggil `onOpenDetail(product)` |
| Klik tombol reset | `resetFilters` | `App.tsx` | Mengembalikan 3 state kontrol ke awal |
| Klik “Jelajahi katalog” | `scrollToCatalog` | `App.tsx` | Scroll ke `#katalog` |
| Klik latar/tombol tutup modal | `handleBackdropClick`, `onClick` | `ProductDetail.tsx` | Memanggil `onClose` |
| Tekan `Escape` saat modal terbuka | `handleKeyDown` | `ProductDetail.tsx` | Memanggil `onClose` |
| Klik tombol hapus kata kunci | arrow `onClick` | `SearchBar.tsx` | Mengirim `''` ke `onChange` |

### Contoh 1 — event dari input

`src/components/SearchBar.tsx`:

```tsx
// EVENT HANDLING: ambil teks terbaru dari input, lalu kirim ke App.
function handleChange(event: ChangeEvent<HTMLInputElement>) {
  onChange(event.target.value)
}
```

```tsx
<input
  id="product-search"
  type="search"
  value={value}
  onChange={handleChange}
  placeholder="Ketik nama produk, misalnya keyboard"
  autoComplete="off"
/>
```

### Contoh 2 — event dari tombol

`src/App.tsx`:

```tsx
// EVENT HANDLING: tambah produk ke favorit, atau hapus jika sudah ada.
const toggleFavorite = useCallback((id: number) => {
  setFavorites((previous) =>
    previous.includes(id)
      ? previous.filter((favoriteId) => favoriteId !== id)
      : [...previous, id],
  )
}, [])
```

```tsx
// EVENT HANDLING: tombol reset mengembalikan semua kontrol ke awal.
function resetFilters() {
  setSearchQuery('')
  setSelectedCategory('all')
  setSortBy('default')
}
```

### Contoh 3 — event keyboard

`src/components/ProductDetail.tsx`:

```tsx
// EFFECT: saat modal terbuka, kunci scroll halaman dan dengarkan Escape.
useEffect(() => {
  if (!product) return

  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  closeButtonRef.current?.focus()

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') onClose()
  }

  document.addEventListener('keydown', handleKeyDown)

  return () => {
    document.body.style.overflow = previousOverflow
    document.removeEventListener('keydown', handleKeyDown)
  }
}, [product, onClose])
```

---

## 5. Conditional rendering

**Conditional rendering** berarti menampilkan unsur tertentu hanya jika suatu kondisi bernilai `true`.

### (a) Empty state saat pencarian tidak cocok

`src/components/ProductList.tsx`:

```tsx
{/* CONDITIONAL RENDERING: grid jika ada hasil, empty state jika tidak. */}
{products.length > 0 ? (
  <div className="product-grid">
    {/* ...kartu produk... */}
  </div>
) : (
  <div className="catalog-empty" role="status">
    <p className="catalog-empty-title">Produk tidak ditemukan</p>
    <p className="catalog-empty-text">/* pesan sesuai kata kunci dan kategori */</p>
    {isFiltered && (
      <Button variant="secondary" onClick={onReset}>
        Reset pencarian &amp; filter
      </Button>
    )}
  </div>
)}
```

Tombol reset juga bersyarat: hanya muncul ketika memang ada filter yang aktif (`isFiltered`).

### (b) Modal hanya muncul saat ada produk dipilih

`src/components/ProductDetail.tsx`:

```tsx
// CONDITIONAL RENDERING: tidak ada produk terpilih = tidak ada modal.
if (!product) return null
```

Di `App.tsx`, modal selalu dipasang tetapi `product`-nya bisa `null`:

```tsx
<ProductDetail
  product={selectedProduct}
  isFavorite={
    selectedProduct !== null && favorites.includes(selectedProduct.id)
  }
  onToggleFavorite={toggleFavorite}
  onClose={closeDetail}
/>
```

### (c) Tombol hapus teks hanya muncul saat input tidak kosong

`src/components/SearchBar.tsx`:

```tsx
{/* CONDITIONAL RENDERING: tombol hapus hanya muncul saat ada teks. */}
{value !== '' && (
  <button
    type="button"
    className="searchbar-clear"
    onClick={() => onChange('')}
    aria-label="Hapus kata pencarian"
  >
    &times;
  </button>
)}
```

### (d) Badge stok dan warna hati mengikuti data

`src/components/ProductCard.tsx`:

```tsx
{/* CONDITIONAL RENDERING: warna dan teks badge mengikuti stok. */}
<Badge tone={product.inStock ? 'success' : 'danger'}>
  {product.inStock ? 'Tersedia' : 'Stok habis'}
</Badge>
```

```tsx
<button
  type="button"
  className={isFavorite ? 'favorite-btn is-active' : 'favorite-btn'}
  onClick={() => onToggleFavorite(product.id)}
  aria-pressed={isFavorite}
>
```

---

## 6. List rendering dengan `map()` dan `key`

### Daftar produk

`src/components/ProductList.tsx` — setiap produk dibuatkan satu `ProductCard`. `key` memakai `product.id` yang unik supaya React tahu kartu mana yang berubah saat urutan/filter berubah.

```tsx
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
```

### Daftar kategori

`src/components/CategoryFilter.tsx` — `key`-nya adalah nama kategori (unik):

```tsx
{/* LIST RENDERING: tombol dibuat dari array, key-nya nilai kategori. */}
{options.map((option) => {
  const isActive = option === selected

  return (
    <button
      key={option}
      type="button"
      className={isActive ? 'chip is-active' : 'chip'}
      onClick={() => onSelect(option)}
      aria-pressed={isActive}
    >
      {option === 'all' ? 'Semua' : option}
    </button>
  )
})}
```

### Daftar pilihan urutan

`src/components/SortSelect.tsx` — `key`-nya adalah `option.value`:

```tsx
{SORT_OPTIONS.map((option) => (
  <option key={option.value} value={option.value}>
    {option.label}
  </option>
))}
```

---

## 7. Alur data secara ringkas

```text
Pengguna mengetik / klik
        │
        ▼
handler di komponen anak (SearchBar, CategoryFilter, SortSelect, ProductCard)
        │  memanggil callback props
        ▼
App mengubah state lewat setter (useState)
        │
        ▼
useMemo menghitung ulang visibleProducts
        │
        ▼
ProductList menerima products baru → map() → ProductCard baru
        │
        ▼
Tampilan berubah (React render ulang)
```

Contoh konkret: mengetik `keyboard` di kolom cari → `handleChange` di `SearchBar` → `setSearchQuery('keyboard')` di `App` → `useMemo` menyaring `PRODUCTS` → `ProductList` menampilkan 2 kartu yang cocok.

---

## 8. Tiga fitur interaktif (minimal)

| Fitur | Cara pakai | State yang terlibat |
| --- | --- | --- |
| Pencarian | Ketik di kolom “Cari produk” | `searchQuery` |
| Filter kategori | Klik chip kategori | `selectedCategory` |
| Pengurutan | Pilih dropdown “Urutkan” | `sortBy` |
| Favorit | Klik ikon hati pada kartu | `favorites` |
| Modal detail | Klik “Lihat detail” pada kartu | `selectedProduct` |
| Empty state + reset | Cari kata yang tidak ada, lalu klik reset | keempat state kontrol |

---

## 9. Cara menjalankan dan memverifikasi

```bash
cd katalog-produk
npm install
npm run dev       # browser: http://localhost:5173
npm run lint      # Oxlint
npm run build     # hasil build di folder dist/
npm run preview   # melihat hasil build
```

Hasil verifikasi yang sudah dilakukan:

- `npm run lint` — lolos tanpa error
- `npm run build` — berhasil, output `dist/`
- 12 kartu tampil, gambar SVG lokal termuat
- Pencarian, filter, urutan, favorit + counter, modal + `Escape`, empty state + reset — semuanya berfungsi
- Tampilan mobile 390 px tanpa scroll horizontal
- 0 error di browser console

---

## 10. Checklist pengumpulan

- [x] Link aplikasi: https://katalog-produk-paw.vercel.app
- [x] Link repository: https://github.com/gggilangrizkyyy/katalog-produk-paw (9 commit)
- [x] Link portofolio dengan kartu tugas: https://portofolio-gilang-iota.vercel.app/#tugas
- [x] Identitas nama + NIM tampil di aplikasi (Hero, About, Footer)
- [x] Screenshot desktop dan mobile — lihat [`docs/screenshots`](docs/screenshots)
- [x]≥ 5 komponen di file terpisah (ada 13 komponen)
- [x] Props + callback, `useState`, event handling, conditional rendering, `map()` + `key`
- [x] Lint dan build lolos
