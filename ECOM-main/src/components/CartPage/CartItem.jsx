import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import QuantityStepper from "../ProductDetail/components/ProductInfo/QuantityStepper";

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-item">
      <div className="cart-item__image-wrap">
        <img src={item.image} alt={item.name} className="cart-item__image" />
      </div>
      <div className="cart-item__content">
        <h2 className="cart-item__name">{item.name}</h2>
        {item.size && <p>Size: <strong>{item.size}</strong></p>}
        {item.color && <p>Color: <strong>{item.color}</strong></p>}
        <strong className="cart-item__price">${item.price}</strong>
      </div>
      <button type="button" className="cart-item__remove" onClick={() => onRemove(item.lineId)} aria-label={`Remove ${item.name}`}>
        <FontAwesomeIcon icon={faTrashCan} />
      </button>
      <div className="cart-item__quantity">
        <QuantityStepper
          quantity={item.quantity}
          onIncrement={() => onQuantityChange(item.lineId, item.quantity + 1)}
          onDecrement={() => onQuantityChange(item.lineId, Math.max(1, item.quantity - 1))}
        />
      </div>
    </article>
  );
}