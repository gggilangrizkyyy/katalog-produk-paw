/*
 * HeartIcon.tsx
 * -----------------------------------------------------------------------------
 * Ikon hati untuk tombol favorit. `filled` menentukan apakah hati diisi penuh
 * atau hanya garis luar, sehingga komponen ini dipakai di banyak tempat.
 */

interface HeartIconProps {
  filled?: boolean
  size?: number
}

// PROPS:
// - filled : true = hati penuh (sudah favorit), false = garis luar
// - size   : ukuran ikon dalam piksel
export function HeartIcon({ filled = false, size = 16 }: HeartIconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 16.6S3.4 12.7 3.4 8.2A3.6 3.6 0 0110 6a3.6 3.6 0 016.6 2.2c0 4.5-6.6 8.4-6.6 8.4z" />
    </svg>
  )
}
