import product1 from "../../assets/products/product-1.png";
import product2 from "../../assets/products/product-6.webp";
import product3 from "../../assets/products/product-7.webp";
import product4 from "../../assets/products/product-8.webp";
import product5 from "../../assets/products/product-9.jpg";
import product6 from "../../assets/products/product-10.webp";
import product7 from "../../assets/products/product-11.webp";
import product8 from "../../assets/products/product-12.webp";
import product9 from "../../assets/products/product-5.png";
import product10 from "../../assets/products/product-6.webp";
import product11 from "../../assets/products/product-7.webp";
import product12 from "../../assets/products/product-8.webp";

// gender: "Men" | "Women"
// category: matches the Shop dropdown sub-items (T-shirts, Shirts, Jeans, Shorts, Hoodie, Jacket)
// brand: matches the Brands dropdown (Versace, Zara, Gucci, Prada, Calvin Klein)
export const PRODUCTS = [
  { id: 1, name: "T-shirt with Tape Details", image: product1, rating: 4.5, price: 120, gender: "Men", category: "T-shirts", brand: "Zara" },
  { id: 2, name: "Skinny Fit Jeans", image: product2, rating: 3.5, price: 240, oldPrice: 260, discount: 20, gender: "Men", category: "Jeans", brand: "Versace" },
  { id: 3, name: "Checkered Shirt", image: product3, rating: 4.5, price: 180, gender: "Men", category: "Shirts", brand: "Gucci" },
  { id: 4, name: "Sleeve Striped T-shirt", image: product4, rating: 4.5, price: 130, oldPrice: 160, discount: 30, gender: "Women", category: "T-shirts", brand: "Prada" },
  { id: 5, name: "Vertical Striped Shirt", image: product5, rating: 5.0, price: 212, oldPrice: 232, discount: 20, gender: "Men", category: "Shirts", brand: "Calvin Klein" },
  { id: 6, name: "Courage Graphic T-shirt", image: product6, rating: 4.0, price: 145, gender: "Men", category: "T-shirts", brand: "Zara" },
  { id: 7, name: "Loose Fit Bermuda Shorts", image: product7, rating: 3.0, price: 80, gender: "Men", category: "Shorts", brand: "Gucci" },
  { id: 8, name: "Faded Skinny Jeans", image: product8, rating: 4.5, price: 210, gender: "Women", category: "Jeans", brand: "Versace" },
  { id: 9, name: "Classic Denim Jacket", image: product9, rating: 4.0, price: 260, oldPrice: 300, discount: 15, gender: "Women", category: "Jacket", brand: "Prada" },
  { id: 10, name: "Full Sleeve Collar Shirt", image: product10, rating: 4.5, price: 175, gender: "Men", category: "Shirts", brand: "Calvin Klein" },
  { id: 11, name: "Relaxed Fit Hoodie", image: product11, rating: 4.8, price: 150, gender: "Women", category: "Hoodie", brand: "Zara" },
  { id: 12, name: "Cargo Pants", image: product12, rating: 4.2, price: 170, oldPrice: 200, discount: 15, gender: "Men", category: "Jeans", brand: "Gucci" },
];