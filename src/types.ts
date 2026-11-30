/*
 * types.ts
 * -----------------------------------------------------------------------------
 * Bentuk data yang dipakai seluruh aplikasi "Katalog Produk".
 * Dengan TypeScript, kesalahan nama field atau nilai kategori langsung
 * terdeteksi sebelum aplikasi dibuka di browser.
 */

// TYPE ALIAS + UNION: kategori hanya boleh salah satu dari nilai berikut.
export type Category =
  | 'Audio'
  | 'Keyboard & Mouse'
  | 'Aksesori'
  | 'Wearable'
  | 'Display & Kamera'
  | 'Penyimpanan'

// UNION TYPE: pilihan urutan pada dropdown nanti (Fase 4).
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating'

// INTERFACE: bentuk satu produk di katalog.
export interface Product {
  id: number
  name: string
  category: Category
  price: number
  description: string
  image: string
  inStock: boolean
  rating: number
}
