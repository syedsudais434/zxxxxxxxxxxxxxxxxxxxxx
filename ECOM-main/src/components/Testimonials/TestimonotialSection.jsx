import { useEffect, useRef, useState, useCallback, useLayoutEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import TestimonialCard from "./TestimonialCard";
import { TESTIMONIALS } from "./Testimonials";

const AUTO_SLIDE_MS = 4000;
const CARD_GAP = 24;
// Matches the .testimonials__slide width set in the CSS media query.
const getCardWidth = () => (window.innerWidth <= 900 ? 260 : 350);

export default function TestimonialsSection() {
  const total = TESTIMONIALS.length;

  // Three copies laid end-to-end so the track can always slide the same
  // direction. "Looping" is an illusion: once we've drifted a full set
  // away from the middle copy, we silently snap the index back into the
  // middle copy with the transition switched off for a single frame —
  // invisible to the eye, but it means the index can climb forever
  // without ever running out of array to render.
  const loopedItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  const [index, setIndex] = useState(total); // start in the middle copy
  const [withTransition, setWithTransition] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [cardWidth, setCardWidth] = useState(350);
  const viewportRef = useRef(null);
  const timerRef = useRef(null);

  useLayoutEffect(() => {
    const measure = () => {
      setViewportWidth(viewportRef.current?.offsetWidth ?? 0);
      setCardWidth(getCardWidth());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const step = cardWidth + CARD_GAP;

  const next = useCallback(() => setIndex((i) => i + 1), []);
  const prev = useCallback(() => setIndex((i) => i - 1), []);

  const restartTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, AUTO_SLIDE_MS);
  }, [next]);

  useEffect(() => {
    restartTimer();
    return () => clearInterval(timerRef.current);
  }, [restartTimer]);

  const handleArrowClick = (direction) => {
    clearInterval(timerRef.current);
    direction === 1 ? next() : prev();
    restartTimer();
  };

  // After the slide-transition finishes, check whether we've wandered into
  // the first or third copy — if so, jump back to the equivalent spot in
  // the middle copy with no transition, so the loop can continue forever.
  const handleTransitionEnd = () => {
    if (index >= total * 2) {
      setWithTransition(false);
      setIndex((i) => i - total);
    } else if (index < total) {
      setWithTransition(false);
      setIndex((i) => i + total);
    }
  };

  // Re-enable the transition on the next frame after a silent snap.
  useEffect(() => {
    if (!withTransition) {
      const id = requestAnimationFrame(() => setWithTransition(true));
      return () => cancelAnimationFrame(id);
    }
  }, [withTransition]);

  const centeredOffset = viewportWidth / 2 - cardWidth / 2 - index * step;

  return (
    <section className="testimonials">
      <div className="testimonials__header">
        <h2 className="testimonials__title">OUR HAPPY CUSTOMERS</h2>
        <div className="testimonials__arrows">
          <button
            className="testimonials__arrow-btn"
            onClick={() => handleArrowClick(-1)}
            aria-label="Previous testimonial"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>
          <button
            className="testimonials__arrow-btn"
            onClick={() => handleArrowClick(1)}
            aria-label="Next testimonial"
          >
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      </div>

      <div
        className="testimonials__viewport"
        ref={viewportRef}
        onMouseEnter={() => clearInterval(timerRef.current)}
        onMouseLeave={restartTimer}
      >
        <div
          className="testimonials__track"
          style={{
            transform: `translateX(${centeredOffset}px)`,
            transition: withTransition
              ? "transform 0.6s cubic-bezier(0.65, 0, 0.35, 1)"
              : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {loopedItems.map((testimonial, i) => (
            <div className="testimonials__slide" key={i}>
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}