/*
 * CategoryFilter.tsx
 * -----------------------------------------------------------------------------
 * Deretan tombol kategori. Satu tombol selalu aktif; pilihan "Semua" berarti
 * tidak memfilter kategori apa pun.
 */

import type { Category } from '../types'

// Nilai filter: salah satu kategori, atau 'all' untuk semua.
export type CategoryFilterValue = 'all' | Category

interface CategoryFilterProps {
  categories: Category[]
  selected: CategoryFilterValue
  onSelect: (value: CategoryFilterValue) => void
}

// PROPS:
// - categories : daftar kategori dari data/products.ts
// - selected   : kategori yang sedang aktif
// - onSelect   : callback saat tombol kategori diklik
export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  // Gabungkan "Semua" dengan kategori lain menjadi satu daftar pilihan.
  const options: CategoryFilterValue[] = ['all', ...categories]

  return (
    <div className="filter-chips" role="group" aria-label="Filter kategori produk">
      {/* LIST RENDERING: tombol dibuat dari array, key-nya nilai kategori. */}
      {options.map((option) => {
        const isActive = option === selected

        return (
          <button
            key={option}
            type="button"
            className={isActive ? 'chip is-active' : 'chip'}
            // EVENT HANDLING: klik mengirim kategori terpilih ke App.
            onClick={() => onSelect(option)}
            aria-pressed={isActive}
          >
            {option === 'all' ? 'Semua' : option}
          </button>
        )
      })}
    </div>
  )
}
