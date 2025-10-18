export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 4999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "High-quality wireless headphones with noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.",
    rating: 4.5,
    reviews: 234,
    inStock: true
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 6999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, GPS, and water resistance.",
    rating: 4.7,
    reviews: 567,
    inStock: true
  },
  {
    id: 3,
    name: "Designer Leather Bag",
    price: 8999,
    category: "Fashion",
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Elegant leather handbag with spacious compartments. Handcrafted with premium materials for lasting quality.",
    rating: 4.8,
    reviews: 189,
    inStock: true
  },
  {
    id: 4,
    name: "Professional Camera",
    price: 45999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Capture stunning photos with this professional-grade camera featuring 24MP sensor and 4K video recording.",
    rating: 4.9,
    reviews: 412,
    inStock: true
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 3499,
    category: "Fashion",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Comfortable running shoes with excellent cushioning and breathable material. Perfect for your daily runs.",
    rating: 4.4,
    reviews: 892,
    inStock: true
  },
  {
    id: 6,
    name: "Luxury Sunglasses",
    price: 5499,
    category: "Fashion",
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "UV-protected sunglasses with premium frames. Stylish design that complements any outfit.",
    rating: 4.6,
    reviews: 345,
    inStock: true
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 2999,
    category: "Electronics",
    image: "https://images.pexels.com/photos/1279406/pexels-photo-1279406.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Portable waterproof speaker with 360-degree sound and 20-hour battery life.",
    rating: 4.3,
    reviews: 678,
    inStock: true
  },
  {
    id: 8,
    name: "Designer Watch",
    price: 12999,
    category: "Fashion",
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Classic timepiece with automatic movement and sapphire crystal. A statement of elegance.",
    rating: 4.9,
    reviews: 234,
    inStock: true
  },
  {
    id: 9,
    name: "Laptop Backpack",
    price: 2499,
    category: "Accessories",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Spacious backpack with padded laptop compartment and ergonomic design for comfort.",
    rating: 4.5,
    reviews: 456,
    inStock: true
  },
  {
    id: 10,
    name: "Wireless Mouse",
    price: 1299,
    category: "Electronics",
    image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Ergonomic wireless mouse with precision tracking and long battery life.",
    rating: 4.2,
    reviews: 789,
    inStock: true
  },
  {
    id: 11,
    name: "Yoga Mat",
    price: 1499,
    category: "Fitness",
    image: "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Non-slip yoga mat with extra cushioning for comfortable practice sessions.",
    rating: 4.4,
    reviews: 567,
    inStock: true
  },
  {
    id: 12,
    name: "Coffee Maker",
    price: 5999,
    category: "Home",
    image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium coffee maker with programmable settings and thermal carafe.",
    rating: 4.6,
    reviews: 234,
    inStock: true
  }
];

export const categories = ["All", "Electronics", "Fashion", "Accessories", "Fitness", "Home"];
