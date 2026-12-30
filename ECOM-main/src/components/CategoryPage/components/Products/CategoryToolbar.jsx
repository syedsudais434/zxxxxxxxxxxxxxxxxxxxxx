export default function CategoryToolbar({ title = "Casual", count, sort, onSortChange, onOpenFilters }) {
  return <div className="category-toolbar" aria-live="polite">
    <h1>{title}</h1>
    <button className="category-toolbar__mobile-filter" onClick={onOpenFilters}>Filters</button>
     <div className="category-toolbar__meta">Showing {count ? 1 : 0}-{Math.min(9, count)} of {count} Products <label>Sort by: <select aria-label="Sort products" value={sort} onChange={(event) => onSortChange(event.target.value)}><option value="popular">Most Popular</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option></select></label></div>
  </div>;
}