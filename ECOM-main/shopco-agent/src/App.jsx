import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import CategoryPage from "./components/CategoryPage/CategoryPage";
import CartPage from "./components/CartPage/CartPage";
import Footer from "./components/Footer/Footer";
import { CartProvider } from "./components/CartPage/CartContext";
import "./App.css";
import ChatAgent from "./components/Agent/ChatAgent";

export default function App() {
  const location = useLocation();
  return (
    <CartProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/category/:style" element={<CategoryPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      {location.pathname !== "/cart" && <Footer />}
      <ChatAgent />
    </CartProvider>
  );
}