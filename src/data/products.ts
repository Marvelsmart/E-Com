export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  stock: number;
}

export const products: Product[] = [
  { id: 'nova-sneaker', name: 'Nova Runner', price: 129, description: 'Lightweight street sneaker with breathable mesh and bold styling.', category: 'Footwear', image: 'https://images.unsplash.com/photo-1519741491440-3eda2b7545b3?auto=format&fit=crop&w=900&q=80', rating: 4.8, reviews: 324, badge: 'Best seller', stock: 45 },
  { id: 'aurora-watch', name: 'Aurora Watch', price: 249, description: 'Smart strategy watch with elegant metal frame and health monitoring.', category: 'Wearables', image: 'https://images.unsplash.com/photo-1518440262180-236b8e0a16f2?auto=format&fit=crop&w=900&q=80', rating: 4.7, reviews: 189, stock: 28 },
  { id: 'luna-backpack', name: 'Luna Pack', price: 79, description: 'All-day commuter backpack with padded storage and water-resistant finish.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', rating: 4.6, reviews: 412, stock: 62 },
  { id: 'sol-glasses', name: 'Sol Sunglasses', price: 59, description: 'Minimal glass design with UV400 protection and ultra-light frame.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=900&q=80', rating: 4.5, reviews: 267, stock: 84 },
  { id: 'pulse-earbuds', name: 'Pulse Earbuds', price: 99, description: 'Noise-isolating wireless earbuds with crisp audio and long playtime.', category: 'Electronics', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80', rating: 4.9, reviews: 556, badge: 'New', stock: 71 },
  { id: 'vivid-jacket', name: 'Vivid Jacket', price: 159, description: 'Insulated urban jacket with matte finish and reflective trim details.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?auto=format&fit=crop&w=900&q=80', rating: 4.4, reviews: 198, stock: 35 },
  { id: 'zen-belt', name: 'Zen Belt', price: 49, description: 'Sustainable woven belt with recycled materials and minimalist buckle.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', rating: 4.6, reviews: 143, stock: 92 },
  { id: 'wave-shirt', name: 'Wave Tee', price: 34, description: 'Organic cotton comfort shirt available in 8 vibrant colors.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', rating: 4.7, reviews: 721, badge: 'Top rated', stock: 156 },
  { id: 'apex-shoes', name: 'Apex Runner', price: 169, description: 'High-performance running shoes with gel cushioning and breathable knit.', category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', rating: 4.9, reviews: 489, stock: 38 },
  { id: 'peak-hoodie', name: 'Peak Hoodie', price: 89, description: 'Cozy oversized hoodie with fleece lining and reinforced seams.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821552-9f6f14a0758f?auto=format&fit=crop&w=900&q=80', rating: 4.8, reviews: 634, badge: 'Bestseller', stock: 49 },
  { id: 'sleek-bag', name: 'Sleek Messenger', price: 119, description: 'Premium leather messenger bag with laptop compartment and RFID blocking.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', rating: 4.7, reviews: 267, stock: 25 },
  { id: 'neon-hat', name: 'Neon Cap', price: 39, description: 'Adjustable baseball cap with embroidered logo and moisture-wicking band.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80', rating: 4.5, reviews: 189, stock: 103 },
  { id: 'swift-shorts', name: 'Swift Shorts', price: 64, description: 'Lightweight athletic shorts with built-in compression and deep pockets.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80', rating: 4.6, reviews: 312, stock: 77 },
  { id: 'echo-speaker', name: 'Echo Speaker', price: 149, description: 'Portable bluetooth speaker with 360° sound and waterproof design.', category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80', rating: 4.8, reviews: 445, stock: 41 },
  { id: 'bliss-socks', name: 'Bliss Socks Pack', price: 29, description: 'Premium 5-pack of moisture-wicking socks in assorted colors.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1567707476812-f3a6a56f6238?auto=format&fit=crop&w=900&q=80', rating: 4.9, reviews: 578, badge: 'New', stock: 198 },
  { id: 'prism-watch', name: 'Prism Watch', price: 199, description: 'Elegant dress watch with sapphire crystal and leather strap.', category: 'Wearables', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80', rating: 4.7, reviews: 221, stock: 19 },
  { id: 'flex-leggings', name: 'Flex Leggings', price: 79, description: 'High-waist yoga leggings with phone pockets and 4-way stretch fabric.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1506629082632-401017062cbd?auto=format&fit=crop&w=900&q=80', rating: 4.8, reviews: 612, stock: 68 },
  { id: 'volt-charger', name: 'Volt Charger', price: 59, description: 'Fast-charging USB-C power adapter with dual port and compact design.', category: 'Electronics', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80', rating: 4.6, reviews: 334, stock: 156 },
  { id: 'crystal-ring', name: 'Crystal Ring', price: 139, description: 'Adjustable sterling silver ring with genuine crystal stone.', category: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80', rating: 4.9, reviews: 289, badge: 'Popular', stock: 33 },
  { id: 'urban-pants', name: 'Urban Cargo', price: 94, description: 'Durable cargo pants with multiple pockets and reinforced stitching.', category: 'Apparel', image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?auto=format&fit=crop&w=900&q=80', rating: 4.5, reviews: 267, stock: 54 },
  { id: 'drift-shoes', name: 'Drift Casual', price: 99, description: 'Versatile casual slip-ons perfect for any occasion.', category: 'Footwear', image: 'https://images.unsplash.com/photo-1549298881-c2b4a04f2fea?auto=format&fit=crop&w=900&q=80', rating: 4.7, reviews: 412, stock: 89 }
];
