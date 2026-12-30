import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function ColorSwatch({ color, active, onClick }) {
  return (
    <button
      type="button"
      className={`color-swatch ${active ? "color-swatch--active" : ""}`}
      style={{ "--swatch-color": color.value }}
      onClick={onClick}
      aria-label={color.name}
      aria-pressed={active}
    >
      {active && <FontAwesomeIcon icon={faCheck} className="color-swatch__check" />}
    </button>
  );
}