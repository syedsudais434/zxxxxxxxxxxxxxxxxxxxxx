export default function ColorFilter({ colors = [], selected = "", onChange = () => {} }) {
  return <div className="category-color-filter">
    {Array.isArray(colors) && colors.map((color, index) => <button key={color.name} type="button" title={color.name} aria-label={color.name} aria-pressed={selected === color.name} className={`category-color-filter__swatch category-color-filter__swatch--${index} ${selected === color.name ? "is-selected" : ""}`} onClick={() => onChange(selected === color.name ? "" : color.name)}>{selected === color.name && "✓"}</button>)}
  </div>;
}