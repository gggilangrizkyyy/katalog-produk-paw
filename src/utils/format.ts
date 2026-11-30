/*
 * format.ts
 * -----------------------------------------------------------------------------
 * Fungsi bantu untuk memformat angka menjadi teks rupiah.
 * Dipakai di ProductCard dan nanti di ProductDetail (Fase 4).
 */

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function formatRupiah(value: number): string {
  return rupiahFormatter.format(value)
}
