import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import StarRating from "../../../NewArrivals/StarRating";
import Button from "../../../Hero/Button";
import ColorSwatch from "./ColorSwatch";
import SizeSelector from "./SizeSelector";
import QuantityStepper from "./QuantityStepper";
import { useCart } from "../../../CartPage/CartContext";

export default function ProductInfo({
  product,
  selectedColor,
  onSelectColor,
  selectedSize,
  onSelectSize,
  quantity,
  onIncrement,
  onDecrement,
}) {
  const {
    id,
    name,
    image,
    rating,
    price,
    oldPrice,
    discount,
    description,
    colors,
    sizes,
  } = product;

  const { addToCart } = useCart();
  const [toast, setToast] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      image,
      price,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setToast(true);
    window.clearTimeout(handleAddToCart._timer);
    handleAddToCart._timer = window.setTimeout(() => setToast(false), 2500);
  };

  return (
    <div className="product-info">
      {toast && (
        <div className="add-to-cart-toast" role="status">
          <FontAwesomeIcon icon={faCircleCheck} className="add-to-cart-toast__icon" />
          {name} added to cart
        </div>
      )}

      <h1 className="product-info__title">{name}</h1>

      <StarRating rating={rating} />

      <div className="product-info__price-row">
        <span className="product-info__price">${price}</span>
        {oldPrice && (
          <span className="product-info__price--old">${oldPrice}</span>
        )}
        {discount && (
          <span className="product-info__discount">-{discount}%</span>
        )}
      </div>

      <p className="product-info__description">{description}</p>

      <div className="product-info__divider" />

      <div className="product-info__section">
        <h2 className="product-info__section-title">Select Colors</h2>
        <div className="product-info__colors">
          {colors.map((color) => (
            <ColorSwatch
              key={color.name}
              color={color}
              active={color.name === selectedColor}
              onClick={() => onSelectColor(color.name)}
            />
          ))}
        </div>
      </div>

      <div className="product-info__divider" />

      <div className="product-info__section">
        <h2 className="product-info__section-title">Choose Size</h2>
        <SizeSelector
          sizes={sizes}
          selectedSize={selectedSize}
          onSelect={onSelectSize}
        />
      </div>

      <div className="product-info__divider" />

      <div className="product-info__actions">
        <QuantityStepper
          quantity={quantity}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
        <Button variant="primary" onClick={handleAddToCart}>Add to Cart</Button>
      </div>
    </div>
  );
}