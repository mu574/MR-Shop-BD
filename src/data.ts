import { Product } from "./types";

/**
 * MR Shop BD - Product List Database
 * To edit, add, or remove products, simply update this array.
 * Prices are in BDT (৳).
 */
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "m10-tws",
    title: "M10 TWS Wireless Earbuds with Power Bank",
    price: 450,
    originalPrice: 990,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
    description: "The M10 TWS is one of the most popular wireless earbuds in Bangladesh. It features an ergonomic design, high-quality audio with heavy bass, an LED digital power indicator, and a charging case that can also act as an emergency power bank for your mobile phone.",
    category: "Gadgets",
    rating: 4.8,
    reviewsCount: 142,
    isAvailable: true,
    features: [
      "Bluetooth 5.1 stable connection",
      "Dynamic LED dual charging status display",
      "2000mAh long battery life charging case",
      "IPX7 sweat and waterproof",
      "Excellent bass and clear treble quality"
    ]
  },
  {
    id: "t900-ultra",
    title: "T900 Ultra Smartwatch - Infinite Display",
    price: 1190,
    originalPrice: 2200,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&auto=format&fit=crop&q=80",
    description: "Stay connected in style with the T900 Ultra Smartwatch. Featuring a massive 2.09-inch edge-to-edge touch display, Bluetooth calling functionality, real-time health trackers (heart rate, blood oxygen), multiple sports modes, and customizable premium watch faces.",
    category: "Smart Watches",
    rating: 4.6,
    reviewsCount: 98,
    isAvailable: true,
    features: [
      "Bluetooth calling with high-quality speaker and mic",
      "2.09\" high-definition bezel-less display",
      "Wireless charging support",
      "Heart rate, step tracker, and sleep monitor",
      "Notification sync (FB, WhatsApp, SMS)"
    ]
  },
  {
    id: "remax-20k",
    title: "Remax 20000mAh Fast Charging Power Bank",
    price: 1650,
    originalPrice: 2800,
    image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=600&auto=format&fit=crop&q=80",
    description: "Never run out of power on the go. This Remax 20000mAh heavy-duty power bank offers dual USB fast charging outputs, a clear digital battery status screen, and a sleek, impact-resistant fireproof shell that fits comfortably in your bag.",
    category: "Accessories",
    rating: 4.9,
    reviewsCount: 120,
    isAvailable: true,
    features: [
      "Huge 20,000mAh durable battery capacity",
      "22.5W super-fast charging support",
      "LED digital remaining power screen",
      "Multiple smart protection systems against overheating",
      "Compact and premium matte finish"
    ]
  },
  {
    id: "sunset-lamp",
    title: "Aesthetic RGB Sunset Projection Lamp",
    price: 340,
    originalPrice: 750,
    image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&auto=format&fit=crop&q=80",
    description: "Transform your bedroom into a warm, aesthetic sanctuary. The USB-powered Sunset Projection Lamp rotates 360 degrees to cast beautiful, circular lights on walls, ceilings, and floors. Perfect for dynamic photography, video content creation, or ambient night lights.",
    category: "Home Decor",
    rating: 4.7,
    reviewsCount: 76,
    isAvailable: true,
    features: [
      "360-degree rotation projection lens",
      "USB plug-and-play with convenient switch",
      "Thickened crystal lens for high-intensity refraction",
      "Sturdy metal base to prevent tipping",
      "Creates a calming sunset glow atmosphere"
    ]
  },
  {
    id: "k9-wireless-mic",
    title: "K9 Wireless Dual Collar Microphone",
    price: 790,
    originalPrice: 1500,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80",
    description: "The K9 is the ultimate wireless clip-on lapel microphone for content creators, TikTokers, and interviewers. It offers crystal clear noise-canceling audio recording, automatic plug-and-play pairing, and runs wirelessly up to 20 meters.",
    category: "Gadgets",
    rating: 4.5,
    reviewsCount: 110,
    isAvailable: true,
    features: [
      "Plug & Play, no bluetooth or app needed",
      "Intelligent active noise reduction technology",
      "20m wireless stable transmission distance",
      "Long-lasting 6-hour rechargeable battery life",
      "Includes two lapel mics and one receiver"
    ]
  },
  {
    id: "desktop-fan",
    title: "Aesthetic USB Rechargeable Desktop Fan",
    price: 680,
    originalPrice: 1250,
    image: "https://images.unsplash.com/photo-1618944847023-3e110dbdf476?w=600&auto=format&fit=crop&q=80",
    description: "Beat the heat in Bangladesh with this beautiful, silent rechargeable desk fan. Equipped with 3-speed wind levels, a 120-degree adjustable fan head, and a rechargeable battery that keeps you cool for hours during load shedding.",
    category: "Appliances",
    rating: 4.4,
    reviewsCount: 54,
    isAvailable: true,
    features: [
      "Whisper-quiet brushless motor",
      "Built-in rechargeable battery (up to 5 hours operation)",
      "3 adjustable wind speed settings",
      "Minimalist sleek aesthetic suitable for study tables",
      "USB Type-C universal charging interface"
    ]
  },
  {
    id: "magnetic-wallet",
    title: "Premium Magnetic Wallet Cardholder for iPhone",
    price: 290,
    originalPrice: 590,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80",
    description: "Carry your cards securely on the back of your phone. Made with premium eco-leather and strong built-in magnets, this minimalist wallet easily snaps on MagSafe-compatible iPhone cases or devices, holding up to 3 cards securely.",
    category: "Accessories",
    rating: 4.3,
    reviewsCount: 39,
    isAvailable: true,
    features: [
      "Strong built-in N52 powerful magnets",
      "Premium scratch-resistant eco-friendly leather",
      "Stores up to 2-3 credit/debit cards or IDs safely",
      "Sleek and flat design that doesn't add bulk",
      "Compatible with all MagSafe cases and phones"
    ]
  },
  {
    id: "motion-night-light",
    title: "Smart Motion Sensor Rechargeable Night Light",
    price: 190,
    originalPrice: 400,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
    description: "Illuminate dark hallways, closets, or stairs instantly. This smart night light features both a motion sensor and a light sensor, turning on automatically when it detects movement in dark environments and shutting off after 20 seconds.",
    category: "Home Decor",
    rating: 4.7,
    reviewsCount: 88,
    isAvailable: true,
    features: [
      "Dual sensors: Motion and light-sensitive activation",
      "Wide 120-degree sensing angle up to 3 meters",
      "Magnetic stick-on backing, easy to mount anywhere",
      "Rechargeable via USB, no batteries required",
      "Warm eye-care LED light that doesn't disturb sleep"
    ]
  }
];

export const CATEGORIES = [
  "All",
  "Gadgets",
  "Smart Watches",
  "Accessories",
  "Home Decor",
  "Appliances"
];
