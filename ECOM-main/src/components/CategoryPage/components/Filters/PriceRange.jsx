export default function PriceRange({ value = [50, 200], onChange = () => {} }) {
  const range = Array.isArray(value) && value.length >= 2 ? value : [50, 200];
  return (
    <div className="category-price-range">
      <div className="category-price-range__labels"><span>${range[0]}</span><span>${range[1]}</span></div>
      <input type="range" min="0" max="300" value={range[0]} onChange={(event) => onChange([Math.min(Number(event.target.value), range[1] - 1), range[1]])} />
      <input type="range" min="0" max="300" value={range[1]} onChange={(event) => onChange([range[0], Math.max(Number(event.target.value), range[0] + 1)])} />
    </div>
  );
}