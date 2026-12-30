import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Breadcrumb from "../ProductDetail/components/Breadcrumb/Breadcrumb";
import Newsletter from "../NewsLetter/Newsletter";
import Footer from "../Footer/Footer";
import FilterSidebar from "./components/Filters/FilterSidebar";
import CategoryToolbar from "./components/Products/CategoryToolbar";
import ProductGrid from "./components/Products/ProductGrid";
import Pagination from "./components/Products/Pagination";
import { categoryProducts, filterOptions } from "./data/categoryData";

export default function CategoryPage() {
  const { style } = useParams();
  const [searchParams] = useSearchParams();

  // URL-driven filters: set by navbar links (Shop dropdown, Brands dropdown, On Sale).
  // These live in the query string rather than sidebar state, so links stay shareable.
  const genderParam = searchParams.get("gender") || "";
  const typeParam = searchParams.get("type") || "";
  const brandParam = searchParams.get("brand") || "";
  const saleParam = searchParams.get("sale") === "true";

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("popular");
  const [filters, setFilters] = useState({ price: [50, 300], color: "", size: "", category: "" });
  const [mobileFilters, setMobileFilters] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 600px)");
    const handleChange = () => setIsMobile(media.matches);
    handleChange();
    media.addEventListener?.("change", handleChange);
    return () => media.removeEventListener?.("change", handleChange);
  }, []);

  // Reset page + sidebar category filter whenever navbar-driven params change,
  // so switching Shop > Women > Jeans doesn't carry over a stale sidebar pick.
  useEffect(() => {
    setPage(1);
  }, [style, genderParam, typeParam, brandParam, saleParam]);

  const filteredProducts = useMemo(() => {
    const safeProducts = Array.isArray(categoryProducts) ? categoryProducts : [];
    const [minPrice, maxPrice] = filters.price;
    return safeProducts
      .filter((product) => product.price >= minPrice && product.price <= maxPrice)
      .filter((product) => !filters.color || product.color === filters.color)
      .filter((product) => !filters.size || product.sizes?.includes(filters.size))
      .filter((product) => !filters.category || product.category === filters.category || product.dressStyle === filters.category)
      .filter((product) => style === "all" || style === undefined || !style || product.dressStyle?.toLowerCase() === style)
      .filter((product) => !genderParam || product.gender === genderParam)
      .filter((product) => !typeParam || product.category?.toLowerCase() === typeParam.toLowerCase())
      .filter((product) => !brandParam || product.brand?.toLowerCase() === brandParam.toLowerCase())
      .filter((product) => !saleParam || Boolean(product.discount))
      .sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : b.rating - a.rating);
  }, [filters, sort, style, genderParam, typeParam, brandParam, saleParam]);

  const pageSize = isMobile ? 6 : 9;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const visibleProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);
  const updateFilters = (next) => { setFilters((current) => ({ ...current, ...next })); setPage(1); };
  const clearFilters = () => {
    setFilters({ price: [50, 300], color: "", size: "", category: "" });
    setPage(1);
  };

  // Page title priority: brand > sale > gender+type > dress style > default "Shop"
  const pageTitle = brandParam
    ? brandParam
    : saleParam
    ? "On Sale"
    : genderParam && typeParam
    ? `${genderParam}'s ${typeParam}`
    : genderParam
    ? `${genderParam}'s Clothing`
    : style && style !== "all"
    ? style.charAt(0).toUpperCase() + style.slice(1)
    : "Shop";

  return <main className="category-page">
    <Breadcrumb style={style} gender={genderParam} type={typeParam} brand={brandParam} sale={saleParam} />
    <div className="category-page__layout">
       <div className={`category-page__filters ${mobileFilters ? "is-open" : ""}`}><FilterSidebar options={filterOptions} filters={filters} onChange={updateFilters} onClear={clearFilters} onClose={() => setMobileFilters(false)} onApply={() => setMobileFilters(false)} /></div>
      <section className="category-page__content">
         <CategoryToolbar title={pageTitle} count={filteredProducts.length} sort={sort} onSortChange={(nextSort) => { setSort(nextSort); setPage(1); }} onOpenFilters={() => setMobileFilters(true)} />
        <ProductGrid products={visibleProducts} />
         <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </section>
    </div>

  </main>;
}