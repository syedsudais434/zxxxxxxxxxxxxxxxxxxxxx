import { Link } from "react-router-dom";
import StarRating from "./StarRating";

export default function ProductCard({ product, style }) {
  const { id, name, image, rating, price, oldPrice, discount } = product;

  return (
    <Link to={`/product/${id}`} className="product-card" style={style} aria-label={`View ${name}`}>
      <div className="product-card__image-wrap">
        <img src={image} alt={name} className="product-card__image" />
      </div>

      <h3 className="product-card__name">{name}</h3>

      <StarRating rating={rating} />

      <div className="product-card__price-row">
        <span className="product-card__price">${price}</span>
        {oldPrice && (
          <span className="product-card__price--old">${oldPrice}</span>
        )}
        {discount && (
          <span className="product-card__discount">-{discount}%</span>
        )}
      </div>
    </Link>
  );
}