export default function ProductThumbnail({ image, name, active, onClick }) {
  return (
    <button
      type="button"
      className={`product-thumbnail ${active ? "product-thumbnail--active" : ""}`}
      onClick={onClick}
      aria-label={`Show ${name} image`}
      aria-pressed={active}
    >
      <img src={image} alt="" className="product-thumbnail__image" />
    </button>
  );
}