import { createContext, useCallback, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = useCallback((product) => {
    const { id, name, image, price, size, color, quantity = 1 } = product;
    // Same product + size + color stacks quantity instead of duplicating the row.
    const lineId = `${id}-${size ?? "nosize"}-${color ?? "nocolor"}`;

    setItems((current) => {
      const existing = current.find((item) => item.lineId === lineId);
      if (existing) {
        return current.map((item) =>
          item.lineId === lineId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { lineId, id, name, image, price, size, color, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((lineId, quantity) => {
    setItems((current) =>
      current.map((item) =>
        item.lineId === lineId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  }, []);

  const removeItem = useCallback((lineId) => {
    setItems((current) => current.filter((item) => item.lineId !== lineId));
  }, []);

  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, addToCart, updateQuantity, removeItem, cartCount }),
    [items, addToCart, updateQuantity, removeItem, cartCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}