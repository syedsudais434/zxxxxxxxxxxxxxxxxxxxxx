import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faCircleCheck } from "@fortawesome/free-solid-svg-icons";

export default function TestimonialCard({ testimonial }) {
  const { name, verified, rating, text } = testimonial;

  return (
    <div className="testimonial-card">
      <div className="testimonial-card__stars">
        {Array.from({ length: rating }).map((_, i) => (
          <FontAwesomeIcon key={i} icon={faStar} className="testimonial-card__star" />
        ))}
      </div>

      <div className="testimonial-card__name-row">
        <h3 className="testimonial-card__name">{name}</h3>
        {verified && (
          <FontAwesomeIcon icon={faCircleCheck} className="testimonial-card__verified" />
        )}
      </div>

      <p className="testimonial-card__text">"{text}"</p>
    </div>
  );
}