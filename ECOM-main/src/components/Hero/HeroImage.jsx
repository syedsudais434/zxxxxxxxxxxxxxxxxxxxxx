import heroImg from "../../assets/hero-img.png";
import diamond from "../../assets/diamond.png";

export default function HeroImage() {
  return (
    <div className="hero__image-wrap">
      <img
        src={diamond}
        alt=""
        className="hero__diamond hero__diamond--top"
      />
      <img
        src={diamond}
        alt=""
        className="hero__diamond hero__diamond--bottom"
      />
      <img src={heroImg} alt="Models wearing SHOP.CO clothing" className="hero__image" />
    </div>
  );
}