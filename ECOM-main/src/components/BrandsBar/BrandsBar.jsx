import versace from "../../assets/brands/versace.png";
import zara from "../../assets/brands/zara.png";
import gucci from "../../assets/brands/gucci.png";
import prada from "../../assets/brands/prada.png";
import calvinKlein from "../../assets/brands/calvinkline.png";

const BRANDS = [
  { name: "Versace", src: versace, className: "brands-bar__logo--versace" },
  { name: "Zara", src: zara, className: "brands-bar__logo--zara" },
  { name: "Gucci", src: gucci, className: "brands-bar__logo--gucci" },
  { name: "Prada", src: prada, className: "brands-bar__logo--prada" },
  { name: "Calvin Klein", src: calvinKlein, className: "brands-bar__logo--calvin-klein" },
];

export default function BrandsBar() {
  return (
    <div className="brands-bar">
      <div className="brands-bar__track">
        {/* Render the list twice back-to-back so the loop is seamless */}
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <img
            key={`${brand.name}-${i}`}
            src={brand.src}
            alt={brand.name}
            className={`brands-bar__logo ${brand.className}`}
          />
        ))}
      </div>
    </div>
  );
}