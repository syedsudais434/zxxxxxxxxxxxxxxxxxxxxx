import ProductCard from "../../../NewArrivals/ProductCard";
import { PRODUCTS } from "../../../TopSelling/Products";

const SUGGESTION_COUNT = 4;

export default function YouMightAlsoLike({ currentProductId }) {
  const suggestions = PRODUCTS.filter((p) => p.id !== currentProductId).slice(
    0,
    SUGGESTION_COUNT,
  );

  if (suggestions.length === 0) return null;

  return (
    <section className="you-might-also-like">
      <h2 className="you-might-also-like__title">You Might Also Like</h2>

      <div className="you-might-also-like__grid">
        {suggestions.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
