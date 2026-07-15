import NewsletterSignup from "./NewsletterSignup.jsx";

/**
 * Site footer — address, phone, hours, plus newsletter signup.
 * Layout uses Flexbox/Grid (see global.css).
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-info">
          <h2 className="footer-brand">Café Fausse</h2>
          <p>1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
          <p>
            <a href="tel:+12025554567">(202) 555-4567</a>
          </p>
          <p>Mon–Sat 5PM–11PM, Sun 5PM–9PM</p>
        </div>
        <div className="footer-newsletter">
          <h3>Stay in Touch</h3>
          <p>Join our newsletter for seasonal menus and special evenings.</p>
          <NewsletterSignup />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
