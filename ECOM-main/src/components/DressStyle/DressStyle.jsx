import StyleCard from "./StyleCard";
import casual from "../../assets/browse/casual.png";
import formal from "../../assets/browse/formal.png";
import party from "../../assets/browse/party.png";
import gym from "../../assets/browse/gym.png";

export default function DressStyle() {
  return (
    <section className="dress-style">
      <div className="dress-style__panel">
        <h2 className="dress-style__title">Browse by Dress Style</h2>

        <div className="dress-style__grid">
          <div className="dress-style__row">
            <StyleCard name="Casual" image={casual} size="narrow" />
            <StyleCard name="Formal" image={formal} size="wide" />
          </div>
          <div className="dress-style__row">
            <StyleCard name="Party" image={party} size="wide" />
            <StyleCard name="Gym" image={gym} size="narrow" />
          </div>
        </div>
      </div>
    </section>
  );
}