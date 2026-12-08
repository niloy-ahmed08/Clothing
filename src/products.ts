
import type { Product } from "./Slice/ProductSlice";

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Casual Shirt",
    category: "Men's Fashion",
    price: 1250,
    oldPrice: 1650,
    image:
      "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=800&auto=format&fit=crop&q=85",
    description:
      "Upgrade your everyday style with this premium casual shirt. Designed with quality fabric, a comfortable fit and a modern look.",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 2,
    name: "Elegant Formal Punjabi",
    category: "Traditional Wear",
    price: 1850,
    oldPrice: 2200,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=85",
    description:
      "A sophisticated traditional outfit designed for special occasions and elegant everyday styling.",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    id: 3,
    name: "Women's Summer Dress",
    category: "Women's Fashion",
    price: 1450,
    oldPrice: 1900,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4f?w=800&auto=format&fit=crop&q=85",
    description:
      "Discover effortless summer fashion with this beautiful dress, designed for comfort and elegance.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 4,
    name: "Classic Winter Jacket",
    category: "Outerwear",
    price: 2450,
    oldPrice: 2900,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=85",
    description:
      "Stay warm and stylish with this premium winter jacket featuring a timeless modern design.",
    sizes: ["M", "L", "XL", "XXL"],
  },
];
