import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";

export default function FilterSection({ title, children, open = true, onToggle }) {
  return (
    <section className={`category-filter-section ${open ? "category-filter-section--open" : ""}`}>
      <button className="category-filter-section__heading" onClick={onToggle} aria-expanded={open}>
        <strong>{title}</strong>
        <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} />
      </button>
      {open && <div className="category-filter-section__content">{children}</div>}
    </section>
  );
}