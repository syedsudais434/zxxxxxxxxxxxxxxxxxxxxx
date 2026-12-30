export default function SizeFilter({ sizes = [], selected = "", onChange = () => {} }) {
  return <div className="category-size-filter">
    {Array.isArray(sizes) && sizes.map((size) => <button key={size} type="button" className={selected === size ? "is-selected" : ""} onClick={() => onChange(selected === size ? "" : size)}>{size}</button>)}
  </div>;
}