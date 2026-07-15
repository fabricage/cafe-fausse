/**
 * API helpers for Café Fausse.
 * Both functions call the Flask backend on localhost:5000 and return parsed JSON.
 * Network failures surface a friendly message instead of a raw fetch error.
 */

const API_BASE = "http://localhost:5000/api";

/**
 * Create a reservation.
 * @param {object} data - { name, email, phone?, time_slot, guests }
 * @returns {Promise<object>} Parsed JSON from the API (includes success/message)
 */
export async function submitReservation(data) {
  try {
    const response = await fetch(`${API_BASE}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    // Attach HTTP status so the form can treat 409 (fully booked) specially if needed
    return { ...result, status: response.status };
  } catch (error) {
    return {
      success: false,
      message:
        "Unable to reach the server. Please confirm the backend is running on port 5000.",
      status: 0,
    };
  }
}

/**
 * Subscribe an email to the newsletter.
 * @param {string} email
 * @returns {Promise<object>} Parsed JSON from the API
 */
export async function subscribeNewsletter(email) {
  try {
    const response = await fetch(`${API_BASE}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = await response.json();
    return { ...result, status: response.status };
  } catch (error) {
    return {
      success: false,
      message:
        "Unable to reach the server. Please confirm the backend is running on port 5000.",
      status: 0,
    };
  }
}
