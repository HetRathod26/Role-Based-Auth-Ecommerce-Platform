export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  description: string;
  features: string[];
  dimensions: string;
  materials: string;
  images: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  trending?: boolean;
  new?: boolean;
  bestseller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "living-room",
    name: "Living Room",
    description: "Sofas, chairs, and tables that define your space",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    productCount: 124,
  },
  {
    id: "bedroom",
    name: "Bedroom",
    description: "Beds, dressers, and nightstands for restful nights",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    productCount: 89,
  },
  {
    id: "dining",
    name: "Dining",
    description: "Tables and chairs for memorable gatherings",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    productCount: 67,
  },
  {
    id: "office",
    name: "Office",
    description: "Desks and chairs for productive workspaces",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    productCount: 45,
  },
  {
    id: "outdoor",
    name: "Outdoor",
    description: "Patio and garden furniture for outdoor living",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    productCount: 56,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Luxe Velvet Sectional",
    price: 18999,
    originalPrice: 20999,
    category: "living-room",
    subcategory: "Sofas",
    description: "Experience unparalleled comfort with our signature velvet sectional. Crafted with premium materials and designed for modern living spaces.",
    features: ["Premium velvet upholstery", "Solid oak frame", "High-density foam cushions", "Reversible chaise", "Stain-resistant fabric"],
    dimensions: "118\" W x 65\" D x 34\" H",
    materials: "Velvet, Oak Wood, High-Density Foam",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
    ],
    rating: 4.9,
    reviews: 234,
    inStock: true,
    trending: true,
    bestseller: true,
  },
  {
    id: "2",
    name: "Nordic Oak Bed Frame",
    price: 14999,
    category: "bedroom",
    subcategory: "Beds",
    description: "Minimalist design meets exceptional craftsmanship. This solid oak bed frame brings Scandinavian elegance to your bedroom.",
    features: ["Solid white oak construction", "Floating design", "Integrated headboard", "Easy assembly", "Supports up to 800 lbs"],
    dimensions: "King: 80\" W x 86\" D x 48\" H",
    materials: "White Oak, Steel Hardware",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    ],
    rating: 4.8,
    reviews: 189,
    inStock: true,
    trending: true,
    new: true,
  },
  {
    id: "3",
    name: "Marble Dining Table",
    price: 12999,
    originalPrice: 15999,
    category: "dining",
    subcategory: "Tables",
    description: "A statement piece for your dining room. Italian marble top paired with a sculptural brass base creates timeless elegance.",
    features: ["Italian Carrara marble top", "Brass-plated steel base", "Seats 6-8", "Heat resistant", "Easy to clean"],
    dimensions: "72\" W x 40\" D x 30\" H",
    materials: "Carrara Marble, Brass-Plated Steel",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    ],
    rating: 4.7,
    reviews: 156,
    inStock: true,
    trending: true,
  },
  {
    id: "4",
    name: "Executive Leather Chair",
    price: 7999,
    category: "office",
    subcategory: "Chairs",
    description: "Work in style with our premium executive chair. Full-grain leather and ergonomic design for all-day comfort.",
    features: ["Full-grain Italian leather", "Adjustable lumbar support", "360° swivel", "Height adjustable", "Memory foam seat"],
    dimensions: "28\" W x 30\" D x 45-50\" H",
    materials: "Italian Leather, Aluminum, Memory Foam",
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
      "https://images.unsplash.com/photo-1589384267710-7a170981ca78?w=800&q=80",
    ],
    rating: 4.8,
    reviews: 312,
    inStock: true,
    bestseller: true,
  },
  {
    id: "5",
    name: "Teak Outdoor Lounge Set",
    price: 16999,
    category: "outdoor",
    subcategory: "Lounge",
    description: "Transform your outdoor space into a resort-style retreat. Weather-resistant teak with plush all-weather cushions.",
    features: ["Grade-A teak wood", "Sunbrella fabric cushions", "Weather resistant", "Modular design", "UV protected"],
    dimensions: "Sofa: 84\" W x 36\" D x 32\" H",
    materials: "Teak Wood, Sunbrella Fabric, Quick-Dry Foam",
    images: [
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    ],
    rating: 4.9,
    reviews: 178,
    inStock: true,
    trending: true,
  },
  {
    id: "6",
    name: "Mid-Century Armchair",
    price: 6499,
    category: "living-room",
    subcategory: "Chairs",
    description: "A modern interpretation of mid-century design. Elegant curves and premium upholstery make this a timeless addition.",
    features: ["Solid walnut legs", "Bouclé fabric upholstery", "Ergonomic design", "Handcrafted", "5-year warranty"],
    dimensions: "32\" W x 34\" D x 33\" H",
    materials: "Walnut Wood, Bouclé Fabric, High-Density Foam",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
    ],
    rating: 4.6,
    reviews: 267,
    inStock: true,
    new: true,
  },
  {
    id: "7",
    name: "Walnut Dresser",
    price: 10499,
    category: "bedroom",
    subcategory: "Dressers",
    description: "Six spacious drawers with soft-close mechanisms. American walnut veneer brings warmth to any bedroom.",
    features: ["American walnut veneer", "Soft-close drawers", "Dovetail joints", "Anti-tip hardware included", "Felt-lined top drawer"],
    dimensions: "62\" W x 20\" D x 34\" H",
    materials: "Walnut Veneer, MDF, Steel Hardware",
    images: [
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
    rating: 4.5,
    reviews: 134,
    inStock: true,
  },
  {
    id: "8",
    name: "Glass Coffee Table",
    price: 5499,
    originalPrice: 6999,
    category: "living-room",
    subcategory: "Tables",
    description: "Tempered glass and brushed brass create an airy, sophisticated centerpiece for your living room.",
    features: ["Tempered glass top", "Brushed brass frame", "Lower shelf for storage", "Easy assembly", "Scratch-resistant"],
    dimensions: "48\" W x 24\" D x 18\" H",
    materials: "Tempered Glass, Brass-Plated Steel",
    images: [
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80",
      "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=800&q=80",
    ],
    rating: 4.4,
    reviews: 198,
    inStock: true,
  },
  {
    id: "9",
    name: "Upholstered Dining Chair",
    price: 5999,
    category: "dining",
    subcategory: "Chairs",
    description: "Comfort meets style in this elegant dining chair. Set of 2 chairs with performance fabric upholstery.",
    features: ["Performance fabric", "Solid wood legs", "Comfortable padding", "Stain resistant", "Set of 2"],
    dimensions: "20\" W x 24\" D x 35\" H (each)",
    materials: "Performance Fabric, Beech Wood, Foam",
    images: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80",
      "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?w=800&q=80",
    ],
    rating: 4.7,
    reviews: 423,
    inStock: true,
    bestseller: true,
  },
  {
    id: "10",
    name: "Standing Desk Pro",
    price: 9999,
    category: "office",
    subcategory: "Desks",
    description: "Electric height-adjustable desk with memory presets. Bamboo top with whisper-quiet dual motors.",
    features: ["Electric dual motors", "4 memory presets", "Bamboo desktop", "Cable management", "Anti-collision system"],
    dimensions: "60\" W x 30\" D x 25-50\" H",
    materials: "Bamboo, Steel Frame, Electric Motors",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
      "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?w=800&q=80",
    ],
    rating: 4.9,
    reviews: 567,
    inStock: true,
    trending: true,
    bestseller: true,
  },
  {
    id: "11",
    name: "Rattan Accent Chair",
    price: 5999,
    category: "living-room",
    subcategory: "Chairs",
    description: "Handwoven rattan brings natural texture and bohemian charm. Perfect as a statement piece or reading nook essential.",
    features: ["Handwoven rattan", "Steel frame", "Includes cushion", "Indoor use", "Lightweight"],
    dimensions: "28\" W x 30\" D x 38\" H",
    materials: "Natural Rattan, Steel, Cotton Cushion",
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    ],
    rating: 4.5,
    reviews: 145,
    inStock: true,
    new: true,
  },
  {
    id: "12",
    name: "Platform Storage Bed",
    price: 11999,
    category: "bedroom",
    subcategory: "Beds",
    description: "Maximize your space with four deep drawers. Upholstered headboard and solid construction for lasting comfort.",
    features: ["4 storage drawers", "Upholstered headboard", "No box spring needed", "Solid wood slats", "Easy assembly"],
    dimensions: "Queen: 64\" W x 86\" D x 45\" H",
    materials: "Fabric Upholstery, Solid Wood, MDF",
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    ],
    rating: 4.6,
    reviews: 289,
    inStock: true,
  },
];

export const getTrendingProducts = () => products.filter(p => p.trending);
export const getNewProducts = () => products.filter(p => p.new);
export const getBestsellers = () => products.filter(p => p.bestseller);
export const getProductsByCategory = (categoryId: string) => products.filter(p => p.category === categoryId);
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getRelatedProducts = (product: Product, limit = 4) => 
  products.filter(p => p.category === product.category && p.id !== product.id).slice(0, limit);
