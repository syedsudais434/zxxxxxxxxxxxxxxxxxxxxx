import { useState } from "react";
import ProductCard from "../NewArrivals/ProductCard";
import Button from "../Hero/Button";
import { PRODUCTS } from "./Products";

// Different starting order than New Arrivals, but pulling from the
// same product pool so "View All" has somewhere to expand into.
const TOP_SELLING_ORDER = [5, 6, 7, 8, 1, 2, 3, 4, 9, 10, 11, 12];

const ORDERED_PRODUCTS = TOP_SELLING_ORDER.map((id) =>
  PRODUCTS.find((p) => p.id === id)
);

const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 8;

export default function TopSelling() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleProducts = ORDERED_PRODUCTS.slice(0, visibleCount);
  const hasMore = visibleCount < ORDERED_PRODUCTS.length;
  const isExpanded = visibleCount > INITIAL_COUNT;

  const handleShowLess = () => {
    setVisibleCount(INITIAL_COUNT);
    document
      .querySelector(".top-selling")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="new-arrivals top-selling">
      <h2 className="new-arrivals__title">Top Selling</h2>

      <div className="new-arrivals__grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {hasMore && (
        <Button
          variant="outline"
          onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}
        >
          View All
        </Button>
      )}

      {!hasMore && isExpanded && (
        <Button variant="outline" onClick={handleShowLess}>
          Show Less
        </Button>
      )}
    </section>
  );
}