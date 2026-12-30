import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function StarRating({ rating, max = 5 }) {
  return (
    <div className="star-rating">
      {Array.from({ length: max }).map((_, i) => (
        <FontAwesomeIcon
          key={i}
          icon={faStar}
          className={`star-rating__star ${
            i < Math.round(rating) ? "star-rating__star--filled" : ""
          }`}
        />
      ))}
      <span className="star-rating__value">{rating}/5</span>
    </div>
  );
}