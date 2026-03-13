export interface Product {
  id: string;
  name: string;
  price: number;
  comparePrice?: number;
  image: string;
  imageAlt?: string;
  badge?: string;
  rating: number;
  reviews: number;
  stock: number;
  viewers: number;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 'aether-pro',
    name: 'AETHER Pro Elite',
    price: 349,
    comparePrice: 449,
    image: '/products/aether-pro.jpg',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 2847,
    stock: 6,
    viewers: 47,
    description: 'Flagship noise-cancelling earbuds with 24K gold-plated accents and studio-grade drivers.',
    category: 'Earbuds',
  },
  {
    id: 'aether-classic',
    name: 'AETHER Classic',
    price: 249,
    comparePrice: 299,
    image: '/products/aether-classic.jpg',
    badge: 'New',
    rating: 4.8,
    reviews: 1523,
    stock: 14,
    viewers: 31,
    description: 'Pure audio refined. Premium wireless earbuds with adaptive noise cancellation.',
    category: 'Earbuds',
  },
  {
    id: 'aether-sport',
    name: 'AETHER Sport',
    price: 199,
    image: '/products/aether-sport.jpg',
    rating: 4.7,
    reviews: 984,
    stock: 22,
    viewers: 18,
    description: 'Engineered for motion. Secure fit, sweat-proof, 12-hour battery.',
    category: 'Earbuds',
  },
  {
    id: 'aether-case',
    name: 'AETHER Charging Case',
    price: 89,
    image: '/products/aether-case.jpg',
    badge: 'Limited',
    rating: 4.9,
    reviews: 612,
    stock: 3,
    viewers: 52,
    description: 'Hand-finished obsidian case with wireless charging and 72-hour battery.',
    category: 'Accessories',
  },
  {
    id: 'aether-cable',
    name: 'AETHER Lux Cable',
    price: 49,
    image: '/products/aether-cable.jpg',
    rating: 4.6,
    reviews: 328,
    stock: 45,
    viewers: 8,
    description: 'Gold-braided USB-C cable. 1.5m length, fast-charge compatible.',
    category: 'Accessories',
  },
  {
    id: 'aether-tips',
    name: 'AETHER Memory Tips',
    price: 29,
    image: '/products/aether-tips.jpg',
    rating: 4.8,
    reviews: 756,
    stock: 30,
    viewers: 12,
    description: 'Memory foam ear tips in 3 sizes. Medical-grade silicone.',
    category: 'Accessories',
  },
];
