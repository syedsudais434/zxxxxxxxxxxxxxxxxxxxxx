import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

// Builds the crumb trail for the current route. Accepts optional props so
// CategoryPage can pass its already-parsed style/gender/type/brand/sale
// state directly, avoiding a second round of parsing here.
export default function Breadcrumb({ style, gender, type, brand, sale, trail }) {
  const location = useLocation();

  const crumbs = trail ?? buildCrumbs({ pathname: location.pathname, style, gender, type, brand, sale });
  const lastIndex = crumbs.length - 1;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <span className="breadcrumb__item" key={`${crumb.label}-${i}`}>
          {i === lastIndex ? (
            <span className="breadcrumb__current" aria-current="page">
              {crumb.label}
            </span>
          ) : (
            <Link to={crumb.to}>{crumb.label}</Link>
          )}
          {i < lastIndex && (
            <FontAwesomeIcon icon={faChevronRight} className="breadcrumb__separator" />
          )}
        </span>
      ))}
    </nav>
  );
}

function buildCrumbs({ pathname, style, gender, type, brand, sale }) {
  const home = { label: "Home", to: "/" };

  if (pathname.startsWith("/cart")) {
    return [home, { label: "Cart", to: "/cart" }];
  }

  if (pathname.startsWith("/product/")) {
    return [home, { label: "Shop", to: "/category/all" }, { label: "Product", to: pathname }];
  }

  if (pathname.startsWith("/category")) {
    const shop = { label: "Shop", to: "/category/all" };

    if (brand) {
      return [home, shop, { label: "Brands", to: "/category/all" }, { label: brand, to: pathname }];
    }
    if (sale) {
      return [home, { label: "On Sale", to: pathname }];
    }
    if (gender && type) {
      return [
        home,
        shop,
        { label: gender, to: `/category/all?gender=${gender}` },
        { label: type, to: pathname },
      ];
    }
    if (gender) {
      return [home, shop, { label: gender, to: pathname }];
    }
    if (style && style !== "all") {
      const label = style.charAt(0).toUpperCase() + style.slice(1);
      return [home, shop, { label, to: pathname }];
    }
    return [home, shop];
  }

  return [home];
}