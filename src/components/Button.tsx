/*
 * Button.tsx
 * -----------------------------------------------------------------------------
 * Tombol yang bisa dipakai ulang di banyak tempat.
 * Cukup kirim `variant` dan `size` yang berbeda, tampilannya menyesuaikan.
 */

import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'sm'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
}

// PROPS:
// - children : teks atau ikon di dalam tombol
// - variant  : primary | secondary | ghost (mengubah warna)
// - size     : md | sm (mengubah ukuran)
// - ...rest  : onClick, type, disabled, aria-label, dan atribut <button> lain
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
