import { useState } from "react";
import { submitReservation } from "../api.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Reservation form.
 * Fields: name, email, phone (optional), datetime-local, guests 1–8.
 * Calls POST /api/reservations and shows table number or error inline.
 */
function ReservationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [tableNumber, setTableNumber] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsError(false);
    setTableNumber(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !timeSlot) {
      setIsError(true);
      setMessage("Please fill in name, email, and date/time.");
      return;
    }

    if (!EMAIL_RE.test(trimmedEmail)) {
      setIsError(true);
      setMessage("Please enter a valid email address.");
      return;
    }

    // datetime-local value must be in the future
    const selected = new Date(timeSlot);
    if (Number.isNaN(selected.getTime()) || selected <= new Date()) {
      setIsError(true);
      setMessage("Please choose a date and time in the future.");
      return;
    }

    // Send the datetime-local value as a naive ISO string (keep local wall clock;
    // avoid toISOString() which would shift to UTC and break seed-slot demos)
    const isoSlot = timeSlot.length === 16 ? `${timeSlot}:00` : timeSlot;

    setLoading(true);
    const result = await submitReservation({
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim() || undefined,
      time_slot: isoSlot,
      guests: Number(guests),
    });
    setLoading(false);

    if (result.success) {
      setIsError(false);
      setTableNumber(result.table_number);
      setMessage(
        result.message ||
          `Reservation confirmed! Your table number is ${result.table_number}.`
      );
      // Clear the form after a successful booking
      setName("");
      setEmail("");
      setPhone("");
      setTimeSlot("");
      setGuests("2");
    } else {
      setIsError(true);
      setMessage(
        result.message || "Unable to complete your reservation. Please try again."
      );
    }
  }

  return (
    <form className="reservation-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="res-name">Name *</label>
          <input
            id="res-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-email">Email *</label>
          <input
            id="res-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-phone">Phone (optional)</label>
          <input
            id="res-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-datetime">Date &amp; Time *</label>
          <input
            id="res-datetime"
            type="datetime-local"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="res-guests">Number of Guests *</label>
          <select
            id="res-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            required
          >
            {/* Guest select is 1–8 per the frontend spec */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Booking…" : "Book Table"}
      </button>

      {message && (
        <p
          className={isError ? "form-message error" : "form-message success"}
          role="status"
        >
          {message}
          {!isError && tableNumber != null && (
            <> Your assigned table is <strong>#{tableNumber}</strong>.</>
          )}
        </p>
      )}
    </form>
  );
}

export default ReservationForm;
