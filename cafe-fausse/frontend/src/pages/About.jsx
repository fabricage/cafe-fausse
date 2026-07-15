/**
 * About page — founding story, owner bios, local sourcing, awards.
 */
function About() {
  return (
    <section className="section">
      <div className="container about-layout">
        <div className="about-main">
          <header className="page-header">
            <h1>About Café Fausse</h1>
          </header>

          <h2>Our Story</h2>
          <p>
            Café Fausse was founded in 2010 by Chef Antonio Rossi and
            restaurateur Maria Lopez. What began as a shared dream — a
            neighborhood fine-dining room with European soul and American
            seasons — has grown into one of Washington’s most beloved tables.
            The name “Fausse” nods to playful elegance: serious cooking, never
            stuffy hospitality.
          </p>

          <h2>Chef Antonio Rossi</h2>
          <p>
            Antonio trained in Lyon and cooked in New York before settling in
            DC. His kitchen emphasizes classical French technique — precise
            sauces, patient braises — applied to Mid-Atlantic produce. Guests
            know him for tasting menus that feel personal rather than
            theatrical.
          </p>

          <h2>Maria Lopez</h2>
          <p>
            Maria shaped the front of house and wine program, pairing warm
            service with a tightly curated cellar. She believes every detail —
            from the first greeting to the last pour — should make guests feel
            expected and at ease.
          </p>

          <h2>Locally Sourced Ingredients</h2>
          <p>
            We partner with Chesapeake watermen, nearby farms, and regional
            artisans. Menus shift with the harvest so flavors stay honest and
            the kitchen stays curious. Sustainability is not a slogan here — it
            is how we shop each week.
          </p>
        </div>

        <aside className="about-sidebar">
          <h2>Awards</h2>
          <ul className="awards-list">
            <li>
              <strong>Culinary Excellence Award</strong>
              <span>2023</span>
            </li>
            <li>
              <strong>Restaurant of the Year</strong>
              <span>2024</span>
            </li>
            <li>
              <strong>Best Fine Dining Experience</strong>
              <span>Foodie Magazine — 2023</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default About;
