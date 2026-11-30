/*
 * Badge.tsx
 * -----------------------------------------------------------------------------
 * Label kecil untuk kategori, status stok, atau penanda lain.
 * `tone` membuat warna badge berbeda sesuai maknanya.
 */

import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'danger'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
}

// PROPS:
// - children : teks yang ditampilkan di dalam badge
// - tone     : neutral | accent | success | danger
export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
