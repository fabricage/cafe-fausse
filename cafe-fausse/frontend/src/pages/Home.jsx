import { Link } from "react-router-dom";
import NewsletterSignup from "../components/NewsletterSignup.jsx";

/**
 * Home page: hero, intro, awards/reviews strip, newsletter signup.
 */
function Home() {
  return (
    <>
      {/* Full-width hero */}
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">Washington, DC</p>
          <h1>Café Fausse</h1>
          <p className="hero-tagline">
            Refined French-inspired cuisine in an intimate fine-dining setting.
          </p>
          <Link to="/reservations" className="btn btn-primary">
            Reserve a Table
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>An Evening of Culinary Craft</h2>
          <p>
            Café Fausse welcomes guests into a warm, candlelit dining room where
            classic French technique meets seasonal Mid-Atlantic ingredients.
            Since 2010, Chef Antonio Rossi and restaurateur Maria Lopez have
            built a house known for thoughtful hospitality, elegant plating, and
            menus that change with the harvest.
          </p>
        </div>
      </section>

      {/* Awards + reviews — CSS Grid */}
      <section className="section section-muted">
        <div className="container">
          <h2 className="section-title">Awards &amp; Guests</h2>
          <div className="awards-grid">
            <article className="award-card">
              <h3>Culinary Excellence Award</h3>
              <p>2023</p>
            </article>
            <article className="award-card">
              <h3>Restaurant of the Year</h3>
              <p>2024</p>
            </article>
            <article className="award-card">
              <h3>Best Fine Dining Experience</h3>
              <p>Foodie Magazine — 2023</p>
            </article>
          </div>
          <div className="reviews-grid">
            <blockquote className="review-card">
              <p>
                “Five stars — every course felt intentional, and the service was
                quietly impeccable. We will be back for anniversaries.”
              </p>
              <footer>— Elena M.</footer>
            </blockquote>
            <blockquote className="review-card">
              <p>
                “★★★★★ A beautiful room and a tasting menu that still feels
                personal. The wine pairing alone is worth the reservation.”
              </p>
              <footer>— James T.</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container newsletter-block">
          <h2>Newsletter</h2>
          <p>Receive seasonal menu notes and invitation-only evenings.</p>
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}

export default Home;
