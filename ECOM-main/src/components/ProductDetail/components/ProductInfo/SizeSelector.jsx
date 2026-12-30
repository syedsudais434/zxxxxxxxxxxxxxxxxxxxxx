export default function SizeSelector({ sizes, selectedSize, onSelect }) {
  return (
    <div className="size-selector" role="group" aria-label="Choose size">
      {sizes.map((size) => (
        <button
          type="button"
          key={size}
          className={`size-selector__pill ${
            size === selectedSize ? "size-selector__pill--active" : ""
          }`}
          onClick={() => onSelect(size)}
          aria-pressed={size === selectedSize}
        >
          {size}
        </button>
      ))}
    </div>
  );
}