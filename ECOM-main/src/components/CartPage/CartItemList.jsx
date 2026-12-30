import CartItem from "./CartItem";

export default function CartItemList({ items = [], onQuantityChange, onRemove }) {
  if (!items.length) {
    return (
      <section className="cart-items cart-items--empty">
        <h2>Your cart is empty</h2>
        <p>Add something you love and it will appear here.</p>
      </section>
    );
  }

  return (
    <section className="cart-items" aria-label="Cart items">
      {items.map((item) => (
        <CartItem
          key={item.lineId}
          item={item}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
}