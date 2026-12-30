import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import Button from "../Hero/Button";

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // hook up to backend later
    console.log("Subscribed:", email);
    setEmail("");
  };

  if (compact) {
    return (
      <section className="newsletter newsletter--compact" aria-label="Newsletter signup">
        <div className="newsletter__inner">
          <h2 className="newsletter__title">OUR LATEST OFFERS</h2>
          <Button type="button" variant="newsletter">
            Subscribe to Newsletter
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="newsletter">
      <div className="newsletter__inner">
        <h2 className="newsletter__title">
          STAY UPTO DATE ABOUT
          <br />
          OUR LATEST OFFERS
        </h2>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          <div className="newsletter__input-wrap">
            <FontAwesomeIcon icon={faEnvelope} className="newsletter__input-icon" />
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="newsletter__submit">
            Subscribe to Newsletter
          </button>
        </form>
      </div>
    </section>
  );
}