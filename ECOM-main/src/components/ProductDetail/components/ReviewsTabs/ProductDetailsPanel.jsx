export default function ProductDetailsPanel() {
  return (
    <div className="product-details-panel">
      <p>
        Crafted from premium combed cotton, this piece is built for everyday
        comfort without sacrificing style. The relaxed fit works equally well
        layered or worn on its own, and the reinforced stitching means it
        holds its shape wash after wash.
      </p>

      <ul className="product-details-panel__specs">
        <li>Material: 100% combed cotton, 180 GSM</li>
        <li>Fit: Regular, true to size</li>
        <li>Care: Machine wash cold, tumble dry low</li>
        <li>Origin: Ethically manufactured</li>
        <li>Care instructions included on inner label</li>
      </ul>
    </div>
  );
}