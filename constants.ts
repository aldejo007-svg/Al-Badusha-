import { Category, Product } from './types';

export const SHOP_NAME = "Al Badhusha";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Mysore Sandal Agarbathi",
    price: 150.00,
    category: Category.AGARBATHI,
    description: "Premium sandalwood incense sticks for a calming spiritual atmosphere.",
    image: "https://picsum.photos/400/400?random=1",
    rating: 4.9,
    stock: 50
  },
  {
    id: 2,
    name: "Royal Oudh Attar (6ml)",
    price: 450.00,
    category: Category.PERFUME_OIL,
    description: "Concentrated alcohol-free Oudh perfume oil with deep woody notes.",
    image: "https://picsum.photos/400/500?random=2",
    rating: 4.8,
    stock: 30
  },
  {
    id: 3,
    name: "Digital Tally Counter",
    price: 80.00,
    category: Category.DIGITAL_COUNTER,
    description: "Compact digital finger counter with LED light, perfect for daily Dhikr.",
    image: "https://picsum.photos/400/400?random=3",
    rating: 4.6,
    stock: 100
  },
  {
    id: 4,
    name: "Golden Azan Wall Clock",
    price: 2500.00,
    category: Category.CLOCK,
    description: "Automatic Azan clock with prayer times for major cities and temperature display.",
    image: "https://picsum.photos/400/400?random=4",
    rating: 4.7,
    stock: 15
  },
  {
    id: 5,
    name: "Ayatul Kursi Gold Frame",
    price: 1200.00,
    category: Category.PHOTO_FRAMES,
    description: "Elegant gold-finished frame featuring Ayatul Kursi calligraphy.",
    image: "https://picsum.photos/400/500?random=5",
    rating: 4.9,
    stock: 10
  },
  {
    id: 6,
    name: "Velvet Prayer Mat",
    price: 850.00,
    category: Category.OTHERS,
    description: "Soft velvet prayer mat with non-slip backing and intricate designs.",
    image: "https://picsum.photos/400/400?random=6",
    rating: 4.8,
    stock: 25
  },
  {
    id: 7,
    name: "Rose Musk Perfume Oil",
    price: 320.00,
    category: Category.PERFUME_OIL,
    description: "Sweet and subtle rose musk fragrance, long-lasting and pure.",
    image: "https://picsum.photos/400/400?random=7",
    rating: 4.5,
    stock: 40
  },
  {
    id: 8,
    name: "Rose Agarbathi Pack",
    price: 120.00,
    category: Category.AGARBATHI,
    description: "Floral scented incense sticks, eco-friendly and hand-rolled.",
    image: "https://picsum.photos/400/400?random=8",
    rating: 4.4,
    stock: 60
  },
  {
    id: 9,
    name: "Kaaba Replica Frame",
    price: 1500.00,
    category: Category.PHOTO_FRAMES,
    description: "Beautiful table-top frame depicting the Holy Kaaba.",
    image: "https://picsum.photos/400/400?random=9",
    rating: 4.8,
    stock: 5
  },
  {
    id: 10,
    name: "Smart Finger Counter",
    price: 150.00,
    category: Category.DIGITAL_COUNTER,
    description: "Bluetooth enabled smart counter that syncs with your phone app.",
    image: "https://picsum.photos/400/400?random=10",
    rating: 4.7,
    stock: 35
  },
  {
    id: 11,
    name: "Table Alarm Clock",
    price: 600.00,
    category: Category.CLOCK,
    description: "Classic analog alarm clock with Islamic geometric dial pattern.",
    image: "https://picsum.photos/400/400?random=11",
    rating: 4.3,
    stock: 20
  },
  {
    id: 12,
    name: "Cotton Prayer Cap",
    price: 100.00,
    category: Category.OTHERS,
    description: "Comfortable white cotton prayer cap (Kufi).",
    image: "https://picsum.photos/400/400?random=12",
    rating: 4.5,
    stock: 80
  }
];