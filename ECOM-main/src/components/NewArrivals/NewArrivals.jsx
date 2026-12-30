import { useState } from "react";
import ProductCard from "./ProductCard";
import Button from "../Hero/Button";
import { PRODUCTS } from "../TopSelling/Products";

const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 8;

export default function NewArrivals() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleProducts = PRODUCTS.slice(0, visibleCount);
  const hasMore = visibleCount < PRODUCTS.length;
  const isExpanded = visibleCount > INITIAL_COUNT;

  const handleShowLess = () => {
    setVisibleCount(INITIAL_COUNT);
    // Scroll back up to the section so the collapse doesn't leave
    // the user stranded lower on the page.
    document
      .querySelector(".new-arrivals")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="new-arrivals">
      <h2 className="new-arrivals__title">New Arrivals</h2>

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
