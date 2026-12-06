export type Category = "Footwear" | "Electronics" | "Fashion" | "Home" | "Fitness";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: Category;
  price: number; // PKR
  compareAt?: number; // PKR, original price when on sale
  rating: number; // 0-5
  reviews: number;
  stock: number;
  description: string;
  image: string;
  badge?: "Bestseller" | "New" | "Sale" | "Low stock";
  featured?: boolean;
}

export const CATEGORIES: Category[] = ["Footwear", "Electronics", "Fashion", "Home", "Fitness"];

export const PRODUCTS: Product[] = [
  { id: "p01", name: "AirFlex Running Shoes", slug: "airflex-running-shoes", category: "Footwear", price: 7499, compareAt: 9999, rating: 4.8, reviews: 214, stock: 18, badge: "Bestseller", featured: true, description: "Lightweight breathable running shoes with responsive foam sole and grippy outsole. Built for daily runs and long walks.", image: "https://picsum.photos/seed/shopnexa-shoes1/800/600" },
  { id: "p02", name: "Urban Street Sneakers", slug: "urban-street-sneakers", category: "Footwear", price: 5999, rating: 4.6, reviews: 156, stock: 24, description: "Clean everyday sneakers with cushioned insole and durable rubber sole. Goes with everything.", image: "https://picsum.photos/seed/shopnexa-shoes2/800/600" },
  { id: "p03", name: "Pro Wireless Headphones", slug: "pro-wireless-headphones", category: "Electronics", price: 12999, compareAt: 15999, rating: 4.9, reviews: 342, stock: 12, badge: "Bestseller", featured: true, description: "Active noise-cancelling headphones with 40-hour battery, deep bass and crystal-clear calls.", image: "https://picsum.photos/seed/shopnexa-audio/800/600" },
  { id: "p04", name: "Smart Watch Series 5", slug: "smart-watch-series-5", category: "Electronics", price: 14999, rating: 4.7, reviews: 198, stock: 9, badge: "New", featured: true, description: "AMOLED display, heart-rate + sleep tracking, 10-day battery and 100+ sport modes.", image: "https://picsum.photos/seed/shopnexa-watch/800/600" },
  { id: "p05", name: "Classic Leather Jacket", slug: "classic-leather-jacket", category: "Fashion", price: 11999, compareAt: 14999, rating: 4.8, reviews: 87, stock: 7, badge: "Sale", description: "Premium genuine-leather jacket with quilted lining. A wardrobe staple that lasts for years.", image: "https://picsum.photos/seed/shopnexa-jacket/800/600" },
  { id: "p06", name: "Cotton Oversized Hoodie", slug: "cotton-oversized-hoodie", category: "Fashion", price: 3499, rating: 4.5, reviews: 264, stock: 32, description: "Heavyweight 400 GSM cotton hoodie. Soft inside, oversized fit, kangaroo pocket.", image: "https://picsum.photos/seed/shopnexa-hoodie/800/600" },
  { id: "p07", name: "Minimal Desk Lamp", slug: "minimal-desk-lamp", category: "Home", price: 4499, rating: 4.6, reviews: 73, stock: 15, description: "Warm-to-cool adjustable LED desk lamp with touch dimmer and USB charging port.", image: "https://picsum.photos/seed/shopnexa-lamp/800/600" },
  { id: "p08", name: "Ceramic Pour-Over Set", slug: "ceramic-pour-over-set", category: "Home", price: 5499, rating: 4.7, reviews: 41, stock: 11, description: "Hand-glazed ceramic pour-over coffee set with carafe and reusable filter. Cafe taste at home.", image: "https://picsum.photos/seed/shopnexa-coffee/800/600" },
  { id: "p09", name: "Adjustable Dumbbell Set 20kg", slug: "adjustable-dumbbell-set", category: "Fitness", price: 18999, compareAt: 22999, rating: 4.8, reviews: 129, stock: 6, badge: "Low stock", featured: true, description: "Space-saving adjustable dumbbells from 2.5kg to 20kg with quick-dial weight change.", image: "https://picsum.photos/seed/shopnexa-dumbbell/800/600" },
  { id: "p10", name: "Pro Yoga Mat 6mm", slug: "pro-yoga-mat", category: "Fitness", price: 2999, rating: 4.6, reviews: 203, stock: 28, description: "Non-slip 6mm TPE yoga mat with carry strap. Joint-friendly cushioning for daily practice.", image: "https://picsum.photos/seed/shopnexa-yoga/800/600" },
  { id: "p11", name: "Mechanical Keyboard RGB", slug: "mechanical-keyboard-rgb", category: "Electronics", price: 9999, rating: 4.7, reviews: 167, stock: 14, badge: "New", description: "Hot-swappable mechanical keyboard with RGB backlight, PBT keycaps and quiet linear switches.", image: "https://picsum.photos/seed/shopnexa-keyboard/800/600" },
  { id: "p12", name: "Canvas Tote Bag", slug: "canvas-tote-bag", category: "Fashion", price: 1999, rating: 4.4, reviews: 92, stock: 40, description: "Sturdy 16oz canvas tote with inner pocket. Fits a 15-inch laptop, books and groceries.", image: "https://picsum.photos/seed/shopnexa-tote/800/600" },
];

export function getProduct(idOrSlug: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function searchProducts(query: string, category: string): Product[] {
  const q = query.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesQuery = q === "" || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function formatPKR(amount: number): string {
  return "Rs " + amount.toLocaleString("en-PK");
}
