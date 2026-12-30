import { Link } from "react-router-dom";

export default function StyleCard({ name, image, size = "normal" }) {
  return (
    <Link
      to={`/category/${name.toLowerCase()}`}
      className={`style-card style-card--${size}`}
      aria-label={`Browse ${name} clothing`}
    >
      <img src={image} alt={name} className="style-card__image" />
    </Link>
  );
}