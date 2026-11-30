/*
 * SortSelect.tsx
 * -----------------------------------------------------------------------------
 * Dropdown untuk mengurutkan produk. Nilai yang dipilih tetap disimpan di App,
 * sehingga komponen ini bisa dipakai ulang tanpa menyimpan state sendiri.
 */

import type { ChangeEvent } from 'react'
import type { SortOption } from '../types'

interface SortSelectProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Urutan awal' },
  { value: 'price-asc', label: 'Harga terendah' },
  { value: 'price-desc', label: 'Harga tertinggi' },
  { value: 'rating', label: 'Rating tertinggi' },
]

// PROPS: value = pilihan aktif, onChange = callback ke App.
export function SortSelect({ value, onChange }: SortSelectProps) {
  // EVENT HANDLING: nilai <select> selalu berupa string, jadi di-cast ke SortOption.
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    onChange(event.target.value as SortOption)
  }

  return (
    <label className="sort-select">
      <span className="sort-select-label">Urutkan</span>
      <select value={value} onChange={handleChange}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
