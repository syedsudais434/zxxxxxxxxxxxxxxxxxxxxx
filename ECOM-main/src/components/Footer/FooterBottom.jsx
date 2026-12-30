const paymentMethods = ["VISA", "●●", "PayPal", "Pay", "G Pay"];

export default function FooterBottom() {
  return (
    <div className="footer-bottom">
      <p className="footer-bottom__copyright">Shop.co © 2000-2023, All Rights Reserved</p>
      <div className="footer-bottom__payments" aria-label="Accepted payment methods">
        {paymentMethods.map((method, index) => (
          <span className={`payment-badge payment-badge--${index}`} key={method}>
            {method}
          </span>
        ))}
      </div>
    </div>
  );
}