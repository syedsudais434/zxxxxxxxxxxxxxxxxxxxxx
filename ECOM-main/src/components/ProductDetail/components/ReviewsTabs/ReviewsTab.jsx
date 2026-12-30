import { useState } from "react";
import ProductDetailsPanel from "./ProductDetailsPanel";
import ReviewsPanel from "./ReviewsPanel";
import FAQsPanel from "./FAQsPanel";

const TABS = [
  { key: "details", label: "Product Details" },
  { key: "reviews", label: "Rating & Reviews" },
  { key: "faqs", label: "FAQs" },
];

export default function ReviewsTab() {
  const [activeTab, setActiveTab] = useState("reviews");

  return (
    <section className="reviews-tab">
      <div className="reviews-tab__bar">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`reviews-tab__link ${
              activeTab === tab.key ? "reviews-tab__link--active" : ""
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="reviews-tab__panel">
        {activeTab === "details" && <ProductDetailsPanel />}
        {activeTab === "reviews" && <ReviewsPanel />}
        {activeTab === "faqs" && <FAQsPanel />}
      </div>
    </section>
  );
}