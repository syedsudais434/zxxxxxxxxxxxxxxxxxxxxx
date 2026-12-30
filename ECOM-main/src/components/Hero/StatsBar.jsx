import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 200, suffix: "+", label: "International Brands" },
  { value: 2000, suffix: "+", label: "High-Quality Products" },
  { value: 30000, suffix: "+", label: "Happy Customers" },
];

function formatNumber(num) {
  return num.toLocaleString("en-US");
}

// Counts from 0 -> target with ease-out, starting after `delay` ms.
function useCountUp(target, { duration = 1600, delay = 0 } = {}) {
  const [value, setValue] = useState(0);
  const frameRef = useRef();

  useEffect(() => {
    let start;
    const timeoutId = setTimeout(() => {
      const step = (timestamp) => {
        if (start === undefined) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        setValue(Math.floor(eased * target));

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
        } else {
          setValue(target);
        }
      };
      frameRef.current = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, delay]);

  return value;
}

function StatValue({ target, suffix }) {
  // 500ms delay lines up with the .stats-bar fade-in-up delay in App.css
  const count = useCountUp(target, { duration: 1600, delay: 500 });
  return (
    <h3 className="stats-bar__value">
      {formatNumber(count)}
      {suffix}
    </h3>
  );
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((stat, i) => (
        <div className="stats-bar__item" key={stat.label}>
          <StatValue target={stat.value} suffix={stat.suffix} />
          <p className="stats-bar__label">{stat.label}</p>
          {i < STATS.length - 1 && <span className="stats-bar__divider" />}
        </div>
      ))}
    </div>
  );
}