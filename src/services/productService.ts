export interface Product {
  id: string
  title: string
  description: string
  category: string
  /** Price in INR (rupees). */
  price: number
  image: string
}

const products: Product[] = [
  {
    id: 'p1',
    title: 'Aurora Wireless Headphones',
    description: 'Over-ear headphones with active noise cancellation and 30-hour battery.',
    category: 'Audio',
    price: 12999,
    image: 'https://picsum.photos/seed/p1/600/450',
  },
  {
    id: 'p2',
    title: 'Pulse Smartwatch',
    description: 'Fitness tracking, heart-rate monitor, and a bright AMOLED display.',
    category: 'Wearables',
    price: 18499,
    image: 'https://picsum.photos/seed/p2/600/450',
  },
  {
    id: 'p3',
    title: 'Nimbus 14 Laptop',
    description: 'Thin-and-light laptop with a 14-inch display and all-day battery.',
    category: 'Computers',
    price: 74990,
    image: 'https://picsum.photos/seed/p3/600/450',
  },
  {
    id: 'p4',
    title: 'Terra Bluetooth Speaker',
    description: 'Rugged, water-resistant speaker with deep bass and 12-hour playback.',
    category: 'Audio',
    price: 4599,
    image: 'https://picsum.photos/seed/p4/600/450',
  },
  {
    id: 'p5',
    title: 'Vista 4K Monitor',
    description: '27-inch 4K UHD monitor with HDR and a USB-C hub.',
    category: 'Computers',
    price: 28999,
    image: 'https://picsum.photos/seed/p5/600/450',
  },
  {
    id: 'p6',
    title: 'Glide Mechanical Keyboard',
    description: 'Hot-swappable mechanical keyboard with per-key RGB.',
    category: 'Accessories',
    price: 7499,
    image: 'https://picsum.photos/seed/p6/600/450',
  },
  {
    id: 'p7',
    title: 'Comet Wireless Mouse',
    description: 'Ergonomic wireless mouse with silent clicks and long battery life.',
    category: 'Accessories',
    price: 2299,
    image: 'https://picsum.photos/seed/p7/600/450',
  },
  {
    id: 'p8',
    title: 'Lumen Desk Lamp',
    description: 'Adjustable LED desk lamp with warm-to-cool color temperature.',
    category: 'Home',
    price: 3199,
    image: 'https://picsum.photos/seed/p8/600/450',
  },
  {
    id: 'p9',
    title: 'Orbit USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, card reader, and power delivery.',
    category: 'Accessories',
    price: 3899,
    image: 'https://picsum.photos/seed/p9/600/450',
  },
  {
    id: 'p10',
    title: 'Echo Earbuds Pro',
    description: 'Compact true-wireless earbuds with spatial audio and a charging case.',
    category: 'Audio',
    price: 9999,
    image: 'https://picsum.photos/seed/p10/600/450',
  },
  {
    id: 'p11',
    title: 'Volt Power Bank 20K',
    description: '20,000mAh power bank with fast charging and dual USB-C ports.',
    category: 'Accessories',
    price: 2999,
    image: 'https://picsum.photos/seed/p11/600/450',
  },
  {
    id: 'p12',
    title: 'Frame Streaming Webcam',
    description: '1080p webcam with autofocus and a built-in privacy shutter.',
    category: 'Computers',
    price: 5499,
    image: 'https://picsum.photos/seed/p12/600/450',
  },
]

export function getProducts(): Product[] {
  return products
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}
