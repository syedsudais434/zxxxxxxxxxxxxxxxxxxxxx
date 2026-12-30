import { useState } from "react";
import FilterSection from "./FilterSection";
import PriceRange from "./PriceRange";
import ColorFilter from "./ColorFilter";
import SizeFilter from "./SizeFilter";

export default function FilterSidebar({ options = {}, filters = {}, onChange = () => {}, onClear = () => {}, onClose = () => {}, onApply = () => {} }) {
  const safeFilters = { price: [50, 300], ...filters };
  const safeOptions = { categories: [], colors: [], sizes: [], dressStyles: [], ...options };
  const [open, setOpen] = useState({ categories: true, price: true, colors: true, size: true, style: true });
  const toggle = (key) => setOpen((current) => ({ ...current, [key]: !current[key] }));
  return <aside className="category-filter-sidebar">
    <div className="category-filter-sidebar__title"><strong>Filters</strong><div className="category-filter-sidebar__title-actions"><button type="button" className="category-filter-sidebar__reset" onClick={onClear} aria-label="Reset all filters" title="Reset filters">↻</button><button type="button" className="category-filter-sidebar__close" onClick={onClose} aria-label="Close filters">×</button></div></div>
    <FilterSection title="Categories" open={open.categories} onToggle={() => toggle("categories")}><div className="category-filter-links">{safeOptions.categories.map((item) => <button key={item} onClick={() => onChange({ category: item })}>{item}<span>›</span></button>)}</div></FilterSection>
    <FilterSection title="Price" open={open.price} onToggle={() => toggle("price")}><PriceRange value={safeFilters.price} onChange={(price) => onChange({ price })} /></FilterSection>
    <FilterSection title="Colors" open={open.colors} onToggle={() => toggle("colors")}><ColorFilter colors={safeOptions.colors} selected={safeFilters.color} onChange={(color) => onChange({ color })} /></FilterSection>
    <FilterSection title="Size" open={open.size} onToggle={() => toggle("size")}><SizeFilter sizes={safeOptions.sizes} selected={safeFilters.size} onChange={(size) => onChange({ size })} /></FilterSection>
     <FilterSection title="Dress Style" open={open.style} onToggle={() => toggle("style")}><div className="category-filter-links">{safeOptions.dressStyles.map((item) => <button key={item} className={filters.category === item ? "is-selected" : ""} onClick={() => onChange({ category: filters.category === item ? "" : item })}>{item}<span>›</span></button>)}</div></FilterSection>
    <button type="button" className="category-filter-sidebar__apply" onClick={onApply}>Apply Filter</button>
  </aside>;
}