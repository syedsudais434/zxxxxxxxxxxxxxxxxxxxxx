import { useMemo, useState } from "react";
import ReviewsToolbar from "./ReviewsToolbar";
import ReviewCard from "./ReviewCard";
import Button from "../../../Hero/Button";
import { REVIEWS } from "./ReviewsData";

const INITIAL_COUNT = 6;
const LOAD_MORE_COUNT = 6;

export default function ReviewsPanel() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [filterRating, setFilterRating] = useState(null);
  const [sortBy, setSortBy] = useState("latest");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviews, setReviews] = useState(REVIEWS);
  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });

  const filteredReviews = useMemo(() => {
    return reviews
      .filter((review) => !filterRating || review.rating === filterRating)
      .sort((a, b) => {
        if (sortBy === "highest") return b.rating - a.rating;
        const aTime = new Date(a.date).getTime();
        const bTime = new Date(b.date).getTime();
        return sortBy === "oldest" ? aTime - bTime : bTime - aTime;
      });
  }, [reviews, filterRating, sortBy]);
  const visibleReviews = filteredReviews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredReviews.length;

  const submitReview = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.comment.trim()) return;
    setReviews((current) => [
      {
        id: `new-${Date.now()}`,
        name: form.name.trim(),
        verified: false,
        rating: Number(form.rating),
        comment: form.comment.trim(),
        date: "Today",
      },
      ...current,
    ]);
    setForm({ name: "", rating: 5, comment: "" });
    setShowReviewForm(false);
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <div className="reviews-panel">
      <ReviewsToolbar
        reviewCount={451 + reviews.length - REVIEWS.length}
        filterRating={filterRating}
        onFilterChange={(rating) => {
          setFilterRating(rating);
          setVisibleCount(INITIAL_COUNT);
        }}
        sortBy={sortBy}
        onSortChange={(value) => {
          setSortBy(value);
          setVisibleCount(INITIAL_COUNT);
        }}
        onWriteReview={() => setShowReviewForm(true)}
      />

      <div className="reviews-panel__grid">
        {visibleReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {hasMore && (
        <div className="reviews-panel__load-more">
          <Button
            variant="outline"
            onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}
          >
            Load More Reviews
          </Button>
        </div>
      )}
      {showReviewForm && (
        <div
          className="review-modal__backdrop"
          role="presentation"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setShowReviewForm(false)
          }
        >
          <form className="review-modal" onSubmit={submitReview}>
            <button
              type="button"
              className="review-modal__close"
              onClick={() => setShowReviewForm(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h2>Write a Review</h2>
            <label>
              Name
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </label>
            <label>
              Star Rating
              <select
                value={form.rating}
                onChange={(event) =>
                  setForm({ ...form, rating: event.target.value })
                }
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} stars
                  </option>
                ))}
              </select>
            </label>
            <label>
              Your Review
              <textarea
                required
                rows="4"
                value={form.comment}
                onChange={(event) =>
                  setForm({ ...form, comment: event.target.value })
                }
              />
            </label>
            <Button variant="primary" type="submit">
              Publish Review
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
