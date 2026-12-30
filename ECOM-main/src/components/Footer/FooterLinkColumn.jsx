export default function FooterLinkColumn({ title, links }) {
  return (
    <nav className="footer-links" aria-label={title}>
      <h3 className="footer-links__title">{title}</h3>
      <ul className="footer-links__list">
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase().replaceAll(" ", "-")}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}