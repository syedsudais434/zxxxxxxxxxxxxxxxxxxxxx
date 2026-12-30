export default function Pagination({ page, totalPages, onChange }) {
  const pages = totalPages <= 5 ? Array.from({ length: totalPages }, (_, index) => index + 1) : [1, 2, 3, "...", totalPages];
  return <nav className="category-pagination" aria-label="Pagination">
    <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>← Previous</button>
    <div>{pages.map((item, index) => <button type="button" key={`${item}-${index}`} disabled={item === "..."} aria-current={item === page ? "page" : undefined} className={item === page ? "is-active" : ""} onClick={() => typeof item === "number" && onChange(item)}>{item}</button>)}</div>
    <button type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next →</button>
  </nav>;
}