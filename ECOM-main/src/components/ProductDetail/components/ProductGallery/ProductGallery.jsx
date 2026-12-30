import ProductThumbnail from "./ProductThumbnail";

export default function ProductGallery({ images, name, activeImage, onSelect }) {
  // Product data may provide strings or image objects. Normalize both shapes
  // before using them so every thumbnail and the main image receive a URL.
  const getSource = (image) => {
    if (typeof image === "string") return image;
    return image?.src ?? image?.url ?? image?.image ?? "";
  };
  const imageSources = (Array.isArray(images) ? images : [])
    .map(getSource)
    .filter(Boolean);
  const fallbackImage = imageSources[0] ?? "";
  const galleryImages = imageSources.length
    ? Array.from({ length: Math.max(3, imageSources.length) }, (_, index) =>
        imageSources[index % imageSources.length]
      )
    : [];
  const selectedIndex = Math.min(Math.max(Number(activeImage) || 0, 0), galleryImages.length - 1);

  return (
    <div className="product-gallery">
      <div className="product-gallery__thumbs">
        {galleryImages.slice(0, 3).map((image, i) => (
          <ProductThumbnail
            key={`product-thumbnail-${i}-${image}`}
            image={image}
            name={name}
            active={i === selectedIndex}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>

      <div className="product-gallery__main">
        {galleryImages.length > 0 && (
          <img
            key={`${galleryImages[selectedIndex]}-${selectedIndex}`}
            src={galleryImages[selectedIndex] || fallbackImage}
            alt={name}
            className="product-gallery__main-image"
          />
        )}
      </div>
    </div>
  );
}