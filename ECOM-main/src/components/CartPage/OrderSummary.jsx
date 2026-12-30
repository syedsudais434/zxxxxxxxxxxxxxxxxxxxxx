import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faTag } from "@fortawesome/free-solid-svg-icons";

export default function OrderSummary({ subtotal, discount, deliveryFee, total }) {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  return (
    <aside className="order-summary" aria-label="Order summary">
      <h2>Order Summary</h2>
      <dl className="order-summary__rows">
        <div><dt>Subtotal</dt><dd>${subtotal}</dd></div>
        <div><dt>Discount (-20%)</dt><dd className="order-summary__discount">-${discount}</dd></div>
        <div><dt>Delivery Fee</dt><dd>${deliveryFee}</dd></div>
        <div className="order-summary__total"><dt>Total</dt><dd>${total}</dd></div>
      </dl>
      <form className="order-summary__promo" onSubmit={(event) => { event.preventDefault(); setPromoApplied(true); }}>
        <div className="order-summary__promo-input">
          <FontAwesomeIcon icon={faTag} />
          <input value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Add promo code" aria-label="Promo code" />
        </div>
        <button type="submit">Apply</button>
      </form>
      {promoApplied && <p className="order-summary__success">Promo code applied</p>}
      <button type="button" className="order-summary__checkout">Go to Checkout <FontAwesomeIcon icon={faArrowRight} /></button>
    </aside>
  );
}