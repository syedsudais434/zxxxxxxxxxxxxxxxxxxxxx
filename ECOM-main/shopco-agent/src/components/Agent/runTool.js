import { PRODUCTS } from "../TopSelling/Products";

const SIZES = ["Small", "Medium", "Large", "X-Large"];
const COLORS = ["Olive", "Green", "Navy"];
const same = (a, b) => a.toLowerCase() === b.toLowerCase();
const info = (p) => ({ id: p.id, name: p.name, price: p.price, discount: p.discount, rating: p.rating,
  gender: p.gender, category: p.category, brand: p.brand, sizes: SIZES, colors: COLORS });

export function runTool(name, input, { cart, navigate }) {
  if (name === "search_products") {
    const { query, gender, category, brand, max_price, on_sale } = input;
    return PRODUCTS.filter((p) =>
      (!query || p.name.toLowerCase().includes(query.toLowerCase())) &&
      (!gender || p.gender === gender) &&
      (!category || same(p.category, category)) &&
      (!brand || same(p.brand, brand)) &&
      (!max_price || p.price <= max_price) &&
      (!on_sale || p.discount)).map(info);
  }
  if (name === "add_to_cart") {
    const p = PRODUCTS.find((x) => x.id === input.product_id);
    const size = SIZES.find((s) => same(s, input.size));
    const color = COLORS.find((c) => same(c, input.color));
    if (!p || !size || !color) return { error: "Invalid product, size or color", sizes: SIZES, colors: COLORS };
    const quantity = Math.max(1, input.quantity || 1);
    cart.addToCart({ id: p.id, name: p.name, image: p.image, price: p.price, size, color, quantity });
    return { added: p.name, size, color, quantity };
  }
  if (name === "view_cart") {
    const subtotal = cart.items.reduce((t, i) => t + i.price * i.quantity, 0);
    const discount = Math.round(subtotal * 0.2);
    const delivery = cart.items.length ? 15 : 0;
    return { items: cart.items.map((i) => ({ line_id: i.lineId, name: i.name, size: i.size, color: i.color,
      price: i.price, quantity: i.quantity })), subtotal, discount, delivery, total: subtotal - discount + delivery };
  }
  if (name === "update_cart") {
    if (!cart.items.some((i) => i.lineId === input.line_id)) return { error: "Line not found" };
    if (input.quantity <= 0) cart.removeItem(input.line_id);
    else cart.updateQuantity(input.line_id, input.quantity);
    return { ok: true };
  }
  if (name === "open_page") {
    if (!/^\/($|cart|product\/\d+|category\/)/.test(input.path)) return { error: "Unknown page" };
    navigate(input.path);
    return { opened: input.path };
  }
  return { error: "Unknown tool" };
}
