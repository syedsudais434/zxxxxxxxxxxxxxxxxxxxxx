import { PRODUCTS } from "../../TopSelling/Products";

export const categoryName = "Casual";
export const totalProducts = 100;
export const productsPerPage = 10;

const productMeta = [
  ["T-shirts", "Green", ["Small", "Medium", "Large"]],
  ["Shirts", "Pink", ["Medium", "Large", "X-Large"]],
  ["T-shirts", "Black", ["Small", "Medium", "Large"]],
  ["Jeans", "Navy", ["Small", "Medium", "Large"]],
  ["Shirts", "Red", ["Medium", "Large", "X-Large"]],
  ["T-shirts", "Orange", ["Small", "Medium", "Large"]],
  ["Shirts", "Green", ["Medium", "Large"]],
  ["T-shirts", "Orange", ["Small", "Medium", "Large"]],
  ["Shorts", "Navy", ["Small", "Medium", "Large"]],
];

export const categoryProducts = PRODUCTS.slice(0, 9).map((product, index) => ({
  ...product,
  name: [
    "Gradient Graphic T-shirt",
    "Polo with Tipping Details",
    "Black Striped T-shirt",
    "Skinny Fit Jeans",
    "Checkered Shirt",
    "Sleeve Striped T-shirt",
    "Vertical Striped Shirt",
    "Courage Graphic T-shirt",
    "Loose Fit Bermuda Shorts",
  ][index],
  oldPrice: product.oldPrice ?? (index === 0 ? null : product.price + 20),
  discount: product.discount ?? (index === 2 ? 30 : index === 5 ? 30 : null),
  category: productMeta[index][0],
  color: productMeta[index][1],
  sizes: productMeta[index][2],
  dressStyle: "Casual",
  // gender/brand already carried over from PRODUCTS via the spread above
}));

export const filterOptions = {
  categories: ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"],
  genders: ["Men", "Women"],
  brands: ["Versace", "Zara", "Gucci", "Prada", "Calvin Klein"],
  colors: [
    { name: "Green", value: "#16b83f" }, { name: "Red", value: "#f04444" },
    { name: "Yellow", value: "#f4d21f" }, { name: "Orange", value: "#f58220" },
    { name: "Navy", value: "#253bcb" }, { name: "Purple", value: "#9c27d7" },
    { name: "Pink", value: "#f01ea5" }, { name: "White", value: "#fff" },
    { name: "Black", value: "#111" },
  ],
  sizes: ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"],
  dressStyles: ["Casual", "Formal", "Party", "Gym"],
};