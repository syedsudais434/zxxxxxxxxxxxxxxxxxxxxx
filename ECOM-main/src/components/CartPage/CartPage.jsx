import { useMemo } from "react";
import Breadcrumb from "../ProductDetail/components/Breadcrumb/Breadcrumb";
import Footer from "../Footer/Footer";
import { useCart } from "./CartContext";
import CartItemList from "./CartItemList";
import OrderSummary from "./OrderSummary";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );
  const discount = Math.round(subtotal * 0.2);
  const deliveryFee = items.length ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

  return (
    <>
      <main className="cart-page">
        <Breadcrumb />
        <h1 className="cart-page__title">Your Cart</h1>
        <div className="cart-page__layout">
          <CartItemList
            items={items}
            onQuantityChange={(lineId, quantity) => updateQuantity(lineId, quantity)}
            onRemove={(lineId) => removeItem(lineId)}
          />
          <OrderSummary
            subtotal={subtotal}
            discount={discount}
            deliveryFee={deliveryFee}
            total={total}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}