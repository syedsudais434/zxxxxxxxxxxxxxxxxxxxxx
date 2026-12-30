import Button from "./Button";
import StatsBar from "./StatsBar";
export default function HeroContent() {
  return (
    <div className="hero__content">
      <h1 className="hero__title">
        FIND CLOTHES
        <br />
        THAT MATCHES
        <br />
        YOUR STYLE
      </h1>

      <p className="hero__subtitle">
        Browse through our diverse range of meticulously crafted garments,
        designed to bring out your individuality and cater to your sense of
        style.
      </p>

      <Button>Shop Now</Button>

      <StatsBar />
    </div>
  );
}
