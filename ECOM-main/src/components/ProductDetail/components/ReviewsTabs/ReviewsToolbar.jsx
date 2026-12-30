import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSliders, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Button from "../../../Hero/Button";

export default function ReviewsToolbar({
  reviewCount,
  filterRating,
  onFilterChange,
  sortBy,
  onSortChange,
  onWriteReview,
}) {
  return (
    <div className="reviews-toolbar">
      <h2 className="reviews-toolbar__title">
        All Reviews{" "}
        <span className="reviews-toolbar__count">({reviewCount})</span>
      </h2>

      <div className="reviews-toolbar__actions">
        <div className="reviews-toolbar__control">
          <button
            className={`reviews-toolbar__filter-btn ${filterRating ? "reviews-toolbar__filter-btn--active" : ""}`}
            aria-label="Filter reviews"
            aria-expanded={Boolean(filterRating)}
            onClick={() => onFilterChange(filterRating ? null : 5)}
          >
            <FontAwesomeIcon icon={faSliders} />
          </button>
          <div className="reviews-toolbar__filter-menu">
            {[null, 5, 4, 3, 2, 1].map((rating) => (
              <button
                key={rating ?? "all"}
                className={filterRating === rating ? "is-selected" : ""}
                onClick={() => onFilterChange(rating)}
              >
                {rating ? `${rating} stars` : "All reviews"}
              </button>
            ))}
          </div>
        </div>

        <label className="reviews-toolbar__sort">
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="highest">Highest Rating</option>
          </select>
          <FontAwesomeIcon
            icon={faChevronDown}
            className="reviews-toolbar__sort-chevron"
          />
        </label>

        <Button variant="primary" onClick={onWriteReview}>
          Write a Review
        </Button>
      </div>
    </div>
  );
}
