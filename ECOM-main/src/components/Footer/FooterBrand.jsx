import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faFacebookF,
  faInstagram,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";

const socials = [
  { label: "X", icon: faXTwitter },
  { label: "Facebook", icon: faFacebookF },
  { label: "Instagram", icon: faInstagram },
  { label: "GitHub", icon: faGithub },
];

export default function FooterBrand() {
  return (
    <div className="footer-brand">
      <a className="footer-brand__logo" href="#top" aria-label="SHOP.CO home">
        SHOP.CO
      </a>
      <p className="footer-brand__description">
        We have clothes that suits your style and which you&apos;re proud to wear.
        <br />
        From women to men.
      </p>
      <div className="footer-brand__socials" aria-label="Social links">
        {socials.map((social) => (
          <a
            className="footer-brand__social"
            href="#"
            aria-label={social.label}
            key={social.label}
          >
            <FontAwesomeIcon icon={social.icon} className="footer-brand__social-icon" />
          </a>
        ))}
      </div>
    </div>
  );
}