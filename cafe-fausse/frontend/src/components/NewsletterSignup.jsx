import { useState } from "react";
import { subscribeNewsletter } from "../api.js";

// Simple client-side email check before calling the API
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter signup form — used on the Home page and in the Footer.
 * preventDefault avoids a full page reload on submit.
 */
function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsError(false);

    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setIsError(true);
      setMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    const result = await subscribeNewsletter(trimmed);
    setLoading(false);

    setIsError(!result.success);
    setMessage(result.message || (result.success ? "Thank you for subscribing!" : "Something went wrong."));
    if (result.success) {
      setEmail("");
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="newsletter-row">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending…" : "Subscribe"}
        </button>
      </div>
      {message && (
        <p className={isError ? "form-message error" : "form-message success"} role="status">
          {message}
        </p>
      )}
    </form>
  );
}

export default NewsletterSignup;
