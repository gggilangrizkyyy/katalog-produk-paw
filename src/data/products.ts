/*
 * products.ts
 * -----------------------------------------------------------------------------
 * Data lokal katalog. Setiap produk punya id unik yang dipakai sebagai `key`
 * saat dirender dengan map() di ProductList.
 *
 * Gambar memakai ilustrasi SVG lokal di folder public/images agar tidak
 * bergantung pada internet dan tidak ada gambar rusak.
 */

import type { Category, Product } from '../types'

// DATA: 12 produk gadget dan aksesori.
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'TWS Aurora Buds',
    category: 'Audio',
    price: 349000,
    description:
      'Earbuds nirkabel dengan noise cancelling dan baterai hingga 24 jam.',
    image: '/images/tws.svg',
    inStock: true,
    rating: 4.6,
  },
  {
    id: 2,
    name: 'Headphone Studio H1',
    category: 'Audio',
    price: 899000,
    description:
      'Headphone over-ear dengan driver 40 mm dan kabel detachable.',
    image: '/images/headphone.svg',
    inStock: true,
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Keyboard Mekanik K68',
    category: 'Keyboard & Mouse',
    price: 649000,
    description:
      'Keyboard 65% hot-swappable dengan switch linear dan lampu RGB.',
    image: '/images/keyboard.svg',
    inStock: true,
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Mouse Wireless M2',
    category: 'Keyboard & Mouse',
    price: 199000,
    description: 'Mouse ringan 2.4 GHz dengan sensor 12.000 DPI.',
    image: '/images/mouse.svg',
    inStock: true,
    rating: 4.4,
  },
  {
    id: 5,
    name: 'Power Bank 20.000 mAh',
    category: 'Aksesori',
    price: 279000,
    description:
      'Power bank fast charging 22.5 W dengan dua port USB dan USB-C.',
    image: '/images/powerbank.svg',
    inStock: true,
    rating: 4.5,
  },
  {
    id: 6,
    name: 'Smartwatch Fit S',
    category: 'Wearable',
    price: 549000,
    description:
      'Jam pintar dengan pemantau detak jantung, GPS, dan layar AMOLED.',
    image: '/images/smartwatch.svg',
    inStock: false,
    rating: 4.3,
  },
  {
    id: 7,
    name: 'Hub USB-C 7-in-1',
    category: 'Aksesori',
    price: 229000,
    description:
      'Hub dengan HDMI 4K, USB 3.0, pembaca SD card, dan PD 100 W.',
    image: '/images/hub.svg',
    inStock: true,
    rating: 4.6,
  },
  {
    id: 8,
    name: 'Monitor 24" FHD',
    category: 'Display & Kamera',
    price: 1499000,
    description:
      'Monitor IPS 24 inci, 75 Hz, dengan port HDMI dan VGA.',
    image: '/images/monitor.svg',
    inStock: true,
    rating: 4.7,
  },
  {
    id: 9,
    name: 'Webcam Full HD',
    category: 'Display & Kamera',
    price: 399000,
    description:
      'Webcam 1080p 30 fps dengan mikrofon ganda dan klip monitor.',
    image: '/images/webcam.svg',
    inStock: false,
    rating: 4.2,
  },
  {
    id: 10,
    name: 'Laptop Stand Aluminium',
    category: 'Aksesori',
    price: 159000,
    description:
      'Stand laptop aluminium lipat dengan tinggi yang bisa diatur.',
    image: '/images/laptop-stand.svg',
    inStock: true,
    rating: 4.5,
  },
  {
    id: 11,
    name: 'SSD Eksternal 512 GB',
    category: 'Penyimpanan',
    price: 699000,
    description:
      'SSD portabel USB-C 3.2 dengan kecepatan baca hingga 1.050 MB/s.',
    image: '/images/ssd.svg',
    inStock: true,
    rating: 4.8,
  },
  {
    id: 12,
    name: 'Speaker Bluetooth Mini',
    category: 'Audio',
    price: 249000,
    description:
      'Speaker portabel tahan air IPX5 dengan baterai hingga 12 jam.',
    image: '/images/speaker.svg',
    inStock: true,
    rating: 4.4,
  },
]

// Daftar kategori unik, dipakai untuk dropdown filter di Fase 4.
export const CATEGORIES: Category[] = [
  'Audio',
  'Keyboard & Mouse',
  'Aksesori',
  'Wearable',
  'Display & Kamera',
  'Penyimpanan',
]
