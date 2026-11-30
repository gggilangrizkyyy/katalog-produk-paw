/*
 * SearchBar.tsx
 * -----------------------------------------------------------------------------
 * Input pencarian nama produk. Komponen ini tidak menyimpan state sendiri:
 * nilainya dikirim dari App lewat props `value`, dan setiap ketikan
 * dilaporkan kembali lewat callback `onChange`.
 */

import type { ChangeEvent } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

// PROPS:
// - value    : isi kotak pencarian (state milik App)
// - onChange : callback yang dipanggil setiap kali pengguna mengetik
export function SearchBar({ value, onChange }: SearchBarProps) {
  // EVENT HANDLING: ambil teks terbaru dari input, lalu kirim ke App.
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value)
  }

  return (
    <div className="searchbar">
      <label className="searchbar-label" htmlFor="product-search">
        Cari produk
      </label>

      <div className="searchbar-field">
        <svg
          className="searchbar-icon"
          viewBox="0 0 20 20"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4 4" strokeLinecap="round" />
        </svg>

        <input
          id="product-search"
          type="search"
          value={value}
          onChange={handleChange}
          placeholder="Ketik nama produk, misalnya keyboard"
          autoComplete="off"
        />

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
      </div>
    </div>
  )
}
