import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Breadcrumb from "./components/Breadcrumb/Breadcrumb";
import ProductGallery from "./components/ProductGallery/ProductGallery";
import ProductInfo from "./components/ProductInfo/ProductInfo";
import { PRODUCTS } from "../TopSelling/Products";
import ReviewsTab from "./components/ReviewsTabs/ReviewsTab";
import YouMightAlsoLike from "./components/YouMightAlsoLike/YouMightAlsoLike";

// Fallback details for products that don't (yet) carry their own
// description / colors / sizes in the product data file.
const DEFAULT_DESCRIPTION =
  "Crafted from a soft and breathable fabric, this piece offers superior comfort and style for any occasion.";
const DEFAULT_COLORS = [
  { name: "Olive", value: "#4a4a2e" },
  { name: "Green", value: "#31473a" },
  { name: "Navy", value: "#2b2b4c" },
];
const DEFAULT_SIZES = ["Small", "Medium", "Large", "X-Large"];

export default function ProductDetail() {
  const { id } = useParams();
  const baseProduct = PRODUCTS.find((p) => p.id === Number(id));

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLORS[0].name);
  const [selectedSize, setSelectedSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);

  // Reset selections and scroll to top whenever the visited product changes.
  useEffect(() => {
    setActiveImage(0);
    setSelectedColor((baseProduct?.colors ?? DEFAULT_COLORS)[0].name);
    setSelectedSize("Large");
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!baseProduct) {
    return (
      <main className="product-detail">
        <p className="product-detail__not-found">
          We couldn&apos;t find that product. <Link to="/">Back to shop</Link>
        </p>
      </main>
    );
  }

  const product = {
    ...baseProduct,
    description: baseProduct.description ?? DEFAULT_DESCRIPTION,
    images: baseProduct.images ?? [baseProduct.image],
    colors: baseProduct.colors ?? DEFAULT_COLORS,
    sizes: baseProduct.sizes ?? DEFAULT_SIZES,
  };

  return (
    <main className="product-detail">
      <Breadcrumb />

      <div className="product-detail__layout">
        <ProductGallery
          images={product.images}
          name={product.name}
          activeImage={activeImage}
          onSelect={setActiveImage}
        />

        <ProductInfo
          product={product}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          quantity={quantity}
          onIncrement={() => setQuantity((q) => q + 1)}
          onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
        />
      </div>

      <ReviewsTab />

      <YouMightAlsoLike currentProductId={product.id} />
    </main>
  );
}
