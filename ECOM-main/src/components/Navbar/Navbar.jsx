import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faUser,
  faMagnifyingGlass,
  faChevronDown,
  faChevronRight,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../CartPage/CartContext";

const SHOP_CATEGORIES = ["T-shirts", "Shirts", "Jeans", "Shorts", "Hoodie", "Jacket"];
const BRANDS = ["Versace", "Zara", "Gucci", "Prada", "Calvin Klein"];
const CLOSE_DELAY_MS = 200;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [activeGender, setActiveGender] = useState("Men"); // which gender column is expanded in the Shop dropdown
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const shopRef = useRef(null);
  const brandsRef = useRef(null);
  // Timers let onMouseLeave schedule a close instead of firing it instantly,
  // so a brief pass through the gap between trigger and panel doesn't kill
  // the menu — if the mouse lands back inside before the timer fires, the
  // corresponding onMouseEnter cancels it.
  const shopCloseTimer = useRef(null);
  const brandsCloseTimer = useRef(null);

  const openShop = () => {
    window.clearTimeout(shopCloseTimer.current);
    setShopOpen(true);
  };
  const scheduleCloseShop = () => {
    shopCloseTimer.current = window.setTimeout(() => setShopOpen(false), CLOSE_DELAY_MS);
  };
  const openBrands = () => {
    window.clearTimeout(brandsCloseTimer.current);
    setBrandsOpen(true);
  };
  const scheduleCloseBrands = () => {
    brandsCloseTimer.current = window.setTimeout(() => setBrandsOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => {
    return () => {
      window.clearTimeout(shopCloseTimer.current);
      window.clearTimeout(brandsCloseTimer.current);
    };
  }, []);

  // Close dropdowns on outside click (desktop hover-dropdowns still need this
  // for keyboard/touch users who tap to open).
  useEffect(() => {
    const handleClick = (event) => {
      if (shopRef.current && !shopRef.current.contains(event.target)) setShopOpen(false);
      if (brandsRef.current && !brandsRef.current.contains(event.target)) setBrandsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const goToShop = (params = {}) => {
    const query = new URLSearchParams(params).toString();
    navigate(`/category/all${query ? `?${query}` : ""}`);
    setShopOpen(false);
    setMenuOpen(false);
  };

  const goToBrand = (brand) => {
    navigate(`/category/all?brand=${encodeURIComponent(brand)}`);
    setBrandsOpen(false);
    setMenuOpen(false);
  };

  const goToSale = () => {
    navigate("/category/all?sale=true");
    setMenuOpen(false);
  };

  const goToNewArrivals = () => {
    setMenuOpen(false);
    if (window.location.pathname === "/") {
      document.querySelector(".new-arrivals")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/");
      // Wait for Home to mount before scrolling.
      window.setTimeout(() => {
        document.querySelector(".new-arrivals")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  return (
    <header className="navbar">
      {/* Mobile-only: toggles the drawer + backdrop below. */}
      <button
        className="navbar__hamburger"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

      <Link to="/" className="navbar__logo">SHOP.CO</Link>

      {/* Dims and click-dismisses the page behind the open drawer. */}
      <div
        className={`navbar__backdrop ${menuOpen ? "navbar__backdrop--open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
        <button
          className="navbar__close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        {/* Shop: hover opens Men/Women, hovering a gender expands its category list */}
        <div
          className="navbar__dropdown"
          ref={shopRef}
          onMouseEnter={() => window.innerWidth > 760 && openShop()}
          onMouseLeave={() => window.innerWidth > 760 && scheduleCloseShop()}
        >
          <button
            type="button"
            className="navbar__link navbar__link--trigger"
            style={{ "--stagger-index": 0 }}
            aria-expanded={shopOpen}
            onClick={() => setShopOpen((open) => !open)}
          >
            Shop
            <FontAwesomeIcon icon={faChevronDown} className="navbar__chevron" />
          </button>

          {shopOpen && <span className="navbar__hover-bridge" aria-hidden="true" />}

          {shopOpen && (
            <div className="navbar__mega">
              <div className="navbar__mega-genders">
                {["Men", "Women"].map((gender) => (
                  <button
                    type="button"
                    key={gender}
                    className={`navbar__mega-gender ${activeGender === gender ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveGender(gender)}
                    onClick={() => goToShop({ gender })}
                  >
                    {gender}
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                ))}
              </div>
              <div className="navbar__mega-categories">
                {SHOP_CATEGORIES.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className="navbar__mega-category"
                    onClick={() => goToShop({ gender: activeGender, type: category })}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="navbar__link"
          style={{ "--stagger-index": 1 }}
          onClick={goToSale}
        >
          On Sale
        </button>

        <button
          type="button"
          className="navbar__link"
          style={{ "--stagger-index": 2 }}
          onClick={goToNewArrivals}
        >
          New Arrivals
        </button>

        {/* Brands: hover opens a simple list, click lands on filtered shop page */}
        <div
          className="navbar__dropdown"
          ref={brandsRef}
          onMouseEnter={() => window.innerWidth > 760 && openBrands()}
          onMouseLeave={() => window.innerWidth > 760 && scheduleCloseBrands()}
        >
          <button
            type="button"
            className="navbar__link navbar__link--trigger"
            style={{ "--stagger-index": 3 }}
            aria-expanded={brandsOpen}
            onClick={() => setBrandsOpen((open) => !open)}
          >
            Brands
            <FontAwesomeIcon icon={faChevronDown} className="navbar__chevron" />
          </button>

          {brandsOpen && <span className="navbar__hover-bridge" aria-hidden="true" />}

          {brandsOpen && (
            <div className="navbar__mega navbar__mega--brands">
              {BRANDS.map((brand) => (
                <button
                  type="button"
                  key={brand}
                  className="navbar__mega-category"
                  onClick={() => goToBrand(brand)}
                >
                  {brand}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="navbar__search">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="navbar__search-icon" />
        <input type="text" placeholder="Search for products..." />
      </div>

      <div className="navbar__icons">
        {/* Mobile-only stand-in for the full search bar, which is hidden
            below 760px alongside .navbar__links. */}
        <button className="navbar__icon-btn navbar__icon-btn--search-mobile" aria-label="Search">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
        <Link to="/cart" className="navbar__icon-btn navbar__icon-btn--cart" aria-label={`Cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}>
          <FontAwesomeIcon icon={faCartShopping} />
          {cartCount > 0 && (
            <span className="navbar__cart-badge" aria-hidden="true">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </Link>
        <button className="navbar__icon-btn" aria-label="Account">
          <FontAwesomeIcon icon={faUser} />
        </button>
      </div>
    </header>
  );
}