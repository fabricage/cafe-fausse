import ReservationForm from "../components/ReservationForm.jsx";

/**
 * Reservations page — booking policy blurb + ReservationForm.
 */
function Reservations() {
  return (
    <section className="section">
      <div className="container narrow">
        <header className="page-header">
          <h1>Reservations</h1>
          <p>
            We hold tables for parties of one to eight. Please arrive within
            fifteen minutes of your reserved time; larger celebrations may be
            arranged by phone. Same-day changes are subject to availability —
            our dining room seats thirty tables each service.
          </p>
        </header>
        <ReservationForm />
      </div>
    </section>
  );
}

export default Reservations;
