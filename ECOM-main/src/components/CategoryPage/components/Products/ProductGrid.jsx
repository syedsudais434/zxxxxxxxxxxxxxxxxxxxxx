import ProductCard from "../../../NewArrivals/ProductCard";

export default function ProductGrid({ products = [] }) {
  const safeProducts = Array.isArray(products) ? products : [];
  if (!safeProducts.length) {
    return <div className="category-product-grid__empty"><strong>No products found</strong><span>Try widening your price range or clearing a filter.</span></div>;
  }
  return <div className="category-product-grid">{safeProducts.map((product, index) => <ProductCard key={product.id} product={product} style={{ "--card-index": index }} />)}</div>;
}