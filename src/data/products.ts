import { Product, Category, Testimonial } from "@/types/product";

export const categories: Category[] = [
  {
    id: "women",
    name: "Women's Fashion",
    slug: "women",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    subcategories: ["Sarees", "Kurtis", "Lehengas", "Western Wear", "Dresses", "Tops"],
  },
  {
    id: "men",
    name: "Men's Fashion",
    slug: "men",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
    subcategories: ["Shirts", "T-Shirts", "Ethnic Wear", "Jeans", "Trousers", "Jackets"],
  },
  {
    id: "kids",
    name: "Kids Collection",
    slug: "kids",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
    subcategories: ["Boys", "Girls", "Infants", "School Wear", "Party Wear"],
  },
];

export const products: Product[] = [
  // Women's Products
  {
    id: "w1",
    name: "Royal Blue Banarasi Silk Saree",
    price: 12999,
    originalPrice: 18999,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",
    ],
    category: "women",
    subcategory: "Sarees",
    description: "Exquisite handwoven Banarasi silk saree with intricate gold zari work. Perfect for weddings and festive occasions.",
    sizes: ["Free Size"],
    colors: [
      { name: "Royal Blue", hex: "#1e3a5f" },
      { name: "Maroon", hex: "#800000" },
      { name: "Emerald", hex: "#046307" },
    ],
    rating: 4.8,
    reviews: 156,
    inStock: true,
    isNew: true,
    discount: 32,
  },
  {
    id: "w2",
    name: "Designer Anarkali Kurti Set",
    price: 4999,
    originalPrice: 6999,
    image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&q=80",
    category: "women",
    subcategory: "Kurtis",
    description: "Elegant Anarkali kurti with delicate embroidery and flowing silhouette.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blush Pink", hex: "#f4c2c2" },
      { name: "Mint Green", hex: "#98ff98" },
    ],
    rating: 4.6,
    reviews: 89,
    inStock: true,
    isTrending: true,
    discount: 29,
  },
  {
    id: "w3",
    name: "Bridal Lehenga Choli",
    price: 45999,
    originalPrice: 65000,
    image: "https://images.unsplash.com/photo-1583391733981-8b530b07842f?w=600&q=80",
    category: "women",
    subcategory: "Lehengas",
    description: "Stunning bridal lehenga with heavy embroidery, sequins, and beadwork.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Red", hex: "#c41e3a" },
      { name: "Maroon", hex: "#800000" },
    ],
    rating: 4.9,
    reviews: 234,
    inStock: true,
    isNew: true,
    discount: 29,
  },
  {
    id: "w4",
    name: "Casual Floral Maxi Dress",
    price: 2499,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    category: "women",
    subcategory: "Western Wear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Yellow", hex: "#ffd700" },
      { name: "Blue", hex: "#4169e1" },
    ],
    rating: 4.4,
    reviews: 67,
    inStock: true,
    isTrending: true,
  },
  // Men's Products
  {
    id: "m1",
    name: "Premium Linen Shirt",
    price: 2999,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    category: "men",
    subcategory: "Shirts",
    description: "Breathable pure linen shirt, perfect for summer occasions.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Navy", hex: "#1e3a5f" },
      { name: "Sky Blue", hex: "#87ceeb" },
    ],
    rating: 4.7,
    reviews: 203,
    inStock: true,
    isNew: true,
    discount: 25,
  },
  {
    id: "m2",
    name: "Royal Sherwani",
    price: 24999,
    originalPrice: 35000,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    category: "men",
    subcategory: "Ethnic Wear",
    description: "Magnificent sherwani with intricate gold embroidery for weddings.",
    sizes: ["38", "40", "42", "44", "46"],
    colors: [
      { name: "Ivory", hex: "#fffff0" },
      { name: "Gold", hex: "#d4af37" },
    ],
    rating: 4.9,
    reviews: 128,
    inStock: true,
    isTrending: true,
    discount: 29,
  },
  {
    id: "m3",
    name: "Classic Polo T-Shirt",
    price: 1499,
    image: "https://images.unsplash.com/photo-1625910513413-5fc49c7d12c7?w=600&q=80",
    category: "men",
    subcategory: "T-Shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1e3a5f" },
      { name: "White", hex: "#ffffff" },
    ],
    rating: 4.5,
    reviews: 312,
    inStock: true,
  },
  {
    id: "m4",
    name: "Slim Fit Denim Jeans",
    price: 2499,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    category: "men",
    subcategory: "Jeans",
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: [
      { name: "Dark Blue", hex: "#00008b" },
      { name: "Black", hex: "#000000" },
    ],
    rating: 4.6,
    reviews: 187,
    inStock: true,
    discount: 29,
  },
  // Kids Products
  {
    id: "k1",
    name: "Princess Party Dress",
    price: 1999,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
    category: "kids",
    subcategory: "Girls",
    description: "Beautiful party dress with tulle and sequins for little princesses.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: [
      { name: "Pink", hex: "#ffc0cb" },
      { name: "Purple", hex: "#800080" },
    ],
    rating: 4.8,
    reviews: 94,
    inStock: true,
    isNew: true,
    discount: 33,
  },
  {
    id: "k2",
    name: "Boys Formal Suit Set",
    price: 2999,
    originalPrice: 4499,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    category: "kids",
    subcategory: "Boys",
    description: "Complete formal suit set including blazer, shirt, and trousers.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: [
      { name: "Navy", hex: "#1e3a5f" },
      { name: "Black", hex: "#000000" },
    ],
    rating: 4.7,
    reviews: 76,
    inStock: true,
    isTrending: true,
    discount: 33,
  },
  {
    id: "k3",
    name: "Kids Cotton T-Shirt Pack",
    price: 999,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&q=80",
    category: "kids",
    subcategory: "Boys",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [
      { name: "Multi", hex: "#ff6b6b" },
    ],
    rating: 4.5,
    reviews: 156,
    inStock: true,
  },
  {
    id: "k4",
    name: "Girls Traditional Lehenga",
    price: 3499,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=600&q=80",
    category: "kids",
    subcategory: "Girls",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: [
      { name: "Red", hex: "#c41e3a" },
      { name: "Pink", hex: "#ff69b4" },
    ],
    rating: 4.8,
    reviews: 89,
    inStock: true,
    isNew: true,
    discount: 30,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    location: "Mumbai",
    comment: "Absolutely in love with my Banarasi saree! The quality is exceptional and the delivery was super fast. Preehal's Paradise never disappoints!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: "t2",
    name: "Rahul Verma",
    location: "Delhi",
    comment: "Bought a sherwani for my wedding. The craftsmanship is outstanding. Everyone complimented my outfit. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: "t3",
    name: "Anita Patel",
    location: "Bangalore",
    comment: "The kids collection is amazing! My daughter loves her party dress. Great quality at reasonable prices.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    id: "t4",
    name: "Vikram Singh",
    location: "Jaipur",
    comment: "Premium quality shirts at affordable prices. The linen shirt feels so luxurious. Will definitely shop again!",
    rating: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
];

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getNewArrivals = (): Product[] => {
  return products.filter((p) => p.isNew);
};

export const getTrendingProducts = (): Product[] => {
  return products.filter((p) => p.isTrending);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};
