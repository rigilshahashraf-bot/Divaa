// In-memory fallback database for Divaa Streetwear platform when MongoDB is offline
const crypto = require("crypto");

const inMemoryProducts = [
  {
    _id: "mock-prod-1",
    name: "CYBERPUNK OVERSIZED TEE",
    description: "Ultra-heavyweight 300GSM organic cotton. Screen-printed reflective silver graphic on back. Relaxed luxury fit inspired by NYC underground raves.",
    price: 49,
    category: "T-Shirts",
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
    featured: true,
    trending: true,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-2",
    name: "NEON ECLIPSE ACID HOODIE",
    description: "Premium loopback French Terry hoodie. Custom purple acid wash, double-lined hood, and high-density rubberized logo print on front chest.",
    price: 89,
    category: "Hoodies",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    featured: true,
    trending: true,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-3",
    name: "SILVER-LINE TECH CARGOS",
    description: "Water-resistant matte nylon cargo trousers. 6-pocket utility layout, metallic buckle adjustments, and signature silver stitch lines.",
    price: 99,
    category: "Cargos",
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
    featured: true,
    trending: false,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-4",
    name: "MATRIX CO-ORD VELOUR SET",
    description: "Luxury velvet-texture heavyweight co-ord set. Drop-shoulder track jacket and wide-leg sweatpants featuring futuristic matte black chrome details.",
    price: 139,
    category: "Co-ords",
    images: ["https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    featured: false,
    trending: true,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-5",
    name: "MATRIX PURPLE-ACCENT BALACLAVA",
    description: "Futuristic rib-knit distressed balaclava. Silver metal brand tab and subtle neon-purple stitch borders for high-end dystopian fashion.",
    price: 29,
    category: "Accessories",
    images: ["https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=800&auto=format&fit=crop"],
    sizes: ["OS"],
    stock: 40,
    featured: false,
    trending: false,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-6",
    name: "AETHER DISTRESSED CARGOS",
    description: "Frayed denim-texture utilitarian cargo pants. Features an oversized streetwear draping design, chrome loop detail, and adjustable hem drawstrings.",
    price: 110,
    category: "Cargos",
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
    featured: false,
    trending: true,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-7",
    name: "ANTIGRAVITY HEAVY SWEATER",
    description: "Knit oversized crewneck sweater with extreme drop shoulder design. Silver chrome wire-mesh knitting style with neon purple details.",
    price: 79,
    category: "Hoodies",
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    stock: 10,
    featured: true,
    trending: true,
    createdAt: new Date()
  },
  {
    _id: "mock-prod-8",
    name: "DIVAA CHROME CHAIN NECKLACE",
    description: "Unisex industrial hardware chain necklace. Features custom 3D printed Divaa logo pendant in pure hand-polished silver metallic finish.",
    price: 35,
    category: "Accessories",
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"],
    sizes: ["OS"],
    stock: 50,
    featured: true,
    trending: true,
    createdAt: new Date()
  }
];

const inMemoryUsers = [
  {
    _id: "mock-user-admin",
    name: "System Admin",
    email: "admin@divaa.com",
    password: crypto.createHash("sha256").update("admin123").digest("hex"),
    role: "admin",
    createdAt: new Date()
  }
];

const inMemoryOrders = [];

module.exports = {
  products: inMemoryProducts,
  users: inMemoryUsers,
  orders: inMemoryOrders
};
