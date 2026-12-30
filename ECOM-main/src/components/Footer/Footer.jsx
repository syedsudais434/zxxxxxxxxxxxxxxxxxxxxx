import Newsletter from "../NewsLetter/Newsletter";
import FooterBrand from "./FooterBrand";
import FooterBottom from "./FooterBottom";
import FooterLinkColumn from "./FooterLinkColumn";

const footerColumns = [
  { title: "COMPANY", links: ["About", "Features", "Works", "Career"] },
  {
    title: "HELP",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  {
    title: "RESOURCES",
    links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
];

export default function Footer() {
  return (
    <main className="footer-page" id="top">
      <div className="footer-page__newsletter-overlap">
        <Newsletter />
      </div>
      <footer className="footer">
        <div className="footer__main">
          <FooterBrand />
          <div className="footer__columns">
            {footerColumns.map((column) => (
              <FooterLinkColumn key={column.title} {...column} />
            ))}
          </div>
        </div>
        <FooterBottom />
      </footer>
    </main>
  );
}