// TechZone Product Data
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "smartphones",
    price: 389999,
    oldPrice: 429999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop",
    badge: "Trending",
    badgeColor: "badge-trending",
    rating: 4.8,
    reviews: 324,
    stock: 15,
    description: "Experience the power of the A17 Pro chip with a stunning titanium design. Featuring a 48MP camera system, Action button, and USB-C connectivity.",
    specs: {
      "Display": "6.7-inch Super Retina XDR",
      "Chip": "A17 Pro",
      "Camera": "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
      "Battery": "Up to 29 hours video playback",
      "Storage": "256GB"
    }
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    category: "smartphones",
    price: 349999,
    oldPrice: 379999,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
    badge: "Best Seller",
    badgeColor: "badge-bestseller",
    rating: 4.7,
    reviews: 512,
    stock: 22,
    description: "The ultimate Galaxy experience with S Pen, AI features, and a brilliant 200MP camera. Titanium frame and powerful Snapdragon processor.",
    specs: {
      "Display": "6.8-inch Dynamic AMOLED 2X",
      "Chip": "Snapdragon 8 Gen 3",
      "Camera": "200MP Main + 50MP Periscope",
      "Battery": "5000mAh",
      "Storage": "256GB"
    }
  },
  {
    id: 3,
    name: "MacBook Pro 14-inch M3",
    category: "laptops",
    price: 459999,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    badge: "New Arrival",
    badgeColor: "badge-new",
    rating: 4.9,
    reviews: 189,
    stock: 8,
    description: "Supercharged by the M3 chip. Liquid Retina XDR display, up to 22 hours of battery life, and pro-level performance for creators.",
    specs: {
      "Display": "14.2-inch Liquid Retina XDR",
      "Chip": "Apple M3",
      "Memory": "16GB Unified Memory",
      "Storage": "512GB SSD",
      "Battery": "Up to 22 hours"
    }
  },
  {
    id: 4,
    name: "Dell XPS 15",
    category: "laptops",
    price: 329999,
    oldPrice: 359999,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    badge: "Popular",
    badgeColor: "badge-popular",
    rating: 4.6,
    reviews: 276,
    stock: 12,
    description: "Stunning InfinityEdge display, powerful Intel Core processors, and premium build quality. Perfect for professionals and creators.",
    specs: {
      "Display": "15.6-inch OLED 3.5K",
      "Processor": "Intel Core i7-13700H",
      "Memory": "16GB DDR5",
      "Storage": "512GB SSD",
      "Graphics": "NVIDIA RTX 4050"
    }
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    category: "headphones",
    price: 89999,
    oldPrice: 99999,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    badge: "Special Deal",
    badgeColor: "badge-deal",
    rating: 4.8,
    reviews: 891,
    stock: 35,
    description: "Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life and multipoint connection.",
    specs: {
      "Type": "Over-ear Wireless",
      "Noise Cancelling": "Industry-leading ANC",
      "Battery": "30 hours",
      "Connectivity": "Bluetooth 5.2",
      "Weight": "250g"
    }
  },
  {
    id: 6,
    name: "Apple AirPods Pro 2",
    category: "headphones",
    price: 64999,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&h=500&fit=crop",
    badge: "Trending",
    badgeColor: "badge-trending",
    rating: 4.7,
    reviews: 1203,
    stock: 48,
    description: "Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio. USB-C charging case with MagSafe.",
    specs: {
      "Type": "In-ear Wireless",
      "Noise Cancelling": "Active Noise Cancellation",
      "Battery": "6 hours + 24 hours case",
      "Chip": "H2",
      "Water Resistance": "IPX4"
    }
  },
  {
    id: 7,
    name: "PlayStation 5 Slim",
    category: "gaming",
    price: 149999,
    oldPrice: 164999,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&h=500&fit=crop",
    badge: "Best Seller",
    badgeColor: "badge-bestseller",
    rating: 4.9,
    reviews: 2156,
    stock: 18,
    description: "Next-gen gaming with lightning-fast loading, haptic feedback, adaptive triggers, and stunning 4K graphics.",
    specs: {
      "Storage": "1TB SSD",
      "Resolution": "Up to 4K 120Hz",
      "Ray Tracing": "Yes",
      "Controller": "DualSense included",
      "Disc Drive": "Ultra HD Blu-ray"
    }
  },
  {
    id: 8,
    name: "Xbox Series X",
    category: "gaming",
    price: 139999,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500&h=500&fit=crop",
    badge: "Popular",
    badgeColor: "badge-popular",
    rating: 4.8,
    reviews: 1876,
    stock: 14,
    description: "The most powerful Xbox ever. 12 teraflops of processing power, 4K gaming at 120 FPS, and Xbox Game Pass compatibility.",
    specs: {
      "Storage": "1TB SSD",
      "Resolution": "True 4K",
      "Frame Rate": "Up to 120 FPS",
      "Ray Tracing": "Hardware accelerated",
      "Backward Compatibility": "Thousands of games"
    }
  },
  {
    id: 9,
    name: "Apple Watch Series 9",
    category: "smartwatches",
    price: 109999,
    oldPrice: 119999,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop",
    badge: "New Arrival",
    badgeColor: "badge-new",
    rating: 4.7,
    reviews: 654,
    stock: 27,
    description: "Powerful S9 SiP, brightest display ever, advanced health features, and the new Double Tap gesture.",
    specs: {
      "Display": "Always-On Retina",
      "Chip": "S9 SiP",
      "Battery": "Up to 18 hours",
      "Health": "ECG, Blood Oxygen, Temperature",
      "Water Resistance": "50m"
    }
  },
  {
    id: 10,
    name: "Samsung Galaxy Watch 6",
    category: "smartwatches",
    price: 79999,
    oldPrice: 89999,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop",
    badge: "Special Deal",
    badgeColor: "badge-deal",
    rating: 4.5,
    reviews: 432,
    stock: 31,
    description: "Advanced health monitoring, sleep coaching, and a beautiful Sapphire Crystal display. Seamless Galaxy ecosystem integration.",
    specs: {
      "Display": "Super AMOLED",
      "Battery": "Up to 40 hours",
      "Health": "BioActive Sensor",
      "OS": "Wear OS",
      "Water Resistance": "5ATM + IP68"
    }
  },
  {
    id: 11,
    name: "Anker PowerCore 20000",
    category: "accessories",
    price: 12999,
    oldPrice: 15999,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    badge: "Limited Offer",
    badgeColor: "badge-limited",
    rating: 4.6,
    reviews: 2103,
    stock: 65,
    description: "High-capacity portable charger with PowerIQ technology. Charge your phone multiple times on the go.",
    specs: {
      "Capacity": "20000mAh",
      "Output": "18W USB-C PD",
      "Ports": "2x USB-A + 1x USB-C",
      "Weight": "343g",
      "Recharge Time": "Approx 6 hours"
    }
  },
  {
    id: 12,
    name: "Logitech MX Master 3S",
    category: "accessories",
    price: 24999,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    badge: "Popular",
    badgeColor: "badge-popular",
    rating: 4.8,
    reviews: 987,
    stock: 42,
    description: "Precision wireless mouse with quiet clicks, MagSpeed scrolling, and multi-device connectivity. Designed for productivity.",
    specs: {
      "Sensor": "8K DPI Optical",
      "Battery": "70 days",
      "Connectivity": "Bluetooth + Logi Bolt",
      "Buttons": "7 customizable",
      "Compatibility": "Windows, macOS, Linux"
    }
  },
  {
    id: 13,
    name: "Google Pixel 8 Pro",
    category: "smartphones",
    price: 279999,
    oldPrice: 299999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
    badge: "Trending",
    badgeColor: "badge-trending",
    rating: 4.6,
    reviews: 298,
    stock: 19,
    description: "AI-powered photography, pure Android experience, and the powerful Tensor G3 chip. Best-in-class computational photography.",
    specs: {
      "Display": "6.7-inch LTPO OLED",
      "Chip": "Google Tensor G3",
      "Camera": "50MP Main + 48MP Ultrawide + 48MP Telephoto",
      "Battery": "5050mAh",
      "Storage": "128GB"
    }
  },
  {
    id: 14,
    name: "ASUS ROG Zephyrus G14",
    category: "laptops",
    price: 389999,
    oldPrice: 419999,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
    badge: "Best Seller",
    badgeColor: "badge-bestseller",
    rating: 4.7,
    reviews: 156,
    stock: 9,
    description: "Ultra-portable gaming laptop with AMD Ryzen 9 and NVIDIA RTX 4060. Exceptional performance in a slim chassis.",
    specs: {
      "Display": "14-inch QHD 165Hz",
      "Processor": "AMD Ryzen 9 7940HS",
      "Graphics": "NVIDIA RTX 4060",
      "Memory": "16GB DDR5",
      "Storage": "1TB SSD"
    }
  },
  {
    id: 15,
    name: "Bose QuietComfort Ultra",
    category: "headphones",
    price: 94999,
    oldPrice: 104999,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop",
    badge: "Special Deal",
    badgeColor: "badge-deal",
    rating: 4.7,
    reviews: 543,
    stock: 23,
    description: "Immersive audio with world-class noise cancellation. CustomTune technology for personalized sound.",
    specs: {
      "Type": "Over-ear Wireless",
      "Noise Cancelling": "World-class ANC",
      "Battery": "24 hours",
      "Spatial Audio": "Immersive Audio",
      "Weight": "250g"
    }
  },
  {
    id: 16,
    name: "Nintendo Switch OLED",
    category: "gaming",
    price: 89999,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop",
    badge: "New Arrival",
    badgeColor: "badge-new",
    rating: 4.8,
    reviews: 3421,
    stock: 28,
    description: "Vibrant 7-inch OLED screen, enhanced audio, and a wide adjustable stand. Play at home or on the go.",
    specs: {
      "Display": "7-inch OLED",
      "Storage": "64GB (expandable)",
      "Battery": "4.5–9 hours",
      "Modes": "TV, Tabletop, Handheld",
      "Resolution": "720p handheld / 1080p docked"
    }
  }
];

// Category data
const categories = [
  {
    id: "smartphones",
    name: "Smartphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "smartphones").length
  },
  {
    id: "laptops",
    name: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "laptops").length
  },
  {
    id: "headphones",
    name: "Headphones & Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "headphones").length
  },
  {
    id: "gaming",
    name: "Gaming",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "gaming").length
  },
  {
    id: "smartwatches",
    name: "Smartwatches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "smartwatches").length
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=300&fit=crop",
    count: products.filter(p => p.category === "accessories").length
  }
];

// Helper functions
function formatPrice(price) {
  return "PKR " + price.toLocaleString("en-PK");
}

function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function getProductsByCategory(category) {
  if (!category || category === "all") return products;
  return products.filter(p => p.category === category);
}