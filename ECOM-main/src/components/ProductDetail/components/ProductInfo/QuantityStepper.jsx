import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

export default function QuantityStepper({ quantity, onIncrement, onDecrement }) {
  return (
    <div className="quantity-stepper">
      <button
        type="button"
        className="quantity-stepper__btn"
        onClick={onDecrement}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
      >
        <FontAwesomeIcon icon={faMinus} />
      </button>

      <span className="quantity-stepper__value" aria-live="polite">
        {quantity}
      </span>

      <button
        type="button"
        className="quantity-stepper__btn"
        onClick={onIncrement}
        aria-label="Increase quantity"
      >
        <FontAwesomeIcon icon={faPlus} />
      </button>
    </div>
  );
}