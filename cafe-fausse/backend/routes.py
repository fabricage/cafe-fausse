"""
API Blueprint for Café Fausse.

All routes are registered under /api by app.py.
Endpoints:
  GET  /api/health
  POST /api/newsletter
  POST /api/reservations
  GET  /api/reservations
"""

import random
import re
from datetime import datetime

from flask import Blueprint, jsonify, request

from models import Customer, Reservation, db

api_bp = Blueprint("api", __name__)

# Simple email format check (server-side validation)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

# The dining room has exactly 30 tables, numbered 1–30
TOTAL_TABLES = 30


@api_bp.get("/health")
def health():
    """Health check used to confirm the API is running."""
    return jsonify({"status": "ok"})


@api_bp.post("/newsletter")
def newsletter():
    """
    Subscribe an email to the newsletter.
    Body: { "email": "..." }
    """
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip()

    if not email or not EMAIL_RE.match(email):
        return jsonify({
            "success": False,
            "message": "Please provide a valid email address.",
        }), 400

    # Find existing customer by email, or create a new newsletter-only row
    customer = Customer.query.filter_by(customer_email=email).first()
    if customer:
        customer.newsletter_signup = True
    else:
        customer = Customer(
            customer_name="Newsletter Subscriber",
            customer_email=email,
            newsletter_signup=True,
        )
        db.session.add(customer)

    db.session.commit()
    return jsonify({
        "success": True,
        "message": "Thank you for subscribing!",
    })


@api_bp.post("/reservations")
def create_reservation():
    """
    Create a reservation and assign a random available table (1–30).

    Body: {
      "name": "...",
      "email": "...",
      "phone": "..." (optional),
      "time_slot": ISO datetime string,
      "guests": int
    }
    """
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    phone = (data.get("phone") or "").strip() or None
    time_slot_raw = data.get("time_slot")
    guests = data.get("guests")

    # --- Validation ---
    if not name or not email or not time_slot_raw:
        return jsonify({
            "success": False,
            "message": "Name, email, and time_slot are required.",
        }), 400

    if not EMAIL_RE.match(email):
        return jsonify({
            "success": False,
            "message": "Please provide a valid email address.",
        }), 400

    try:
        guests = int(guests)
    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Guests must be an integer between 1 and 20.",
        }), 400

    if guests < 1 or guests > 20:
        return jsonify({
            "success": False,
            "message": "Guests must be between 1 and 20.",
        }), 400

    try:
        # Accept ISO strings; strip timezone so we store naive datetimes
        time_slot = datetime.fromisoformat(str(time_slot_raw).replace("Z", "+00:00"))
        if time_slot.tzinfo is not None:
            time_slot = time_slot.replace(tzinfo=None)
    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "time_slot must be a valid ISO datetime string.",
        }), 400

    # --- Core booking logic: 30 tables, pick a free one at random ---
    existing = Reservation.query.filter_by(time_slot=time_slot).all()
    taken = {r.table_number for r in existing}
    available = [n for n in range(1, TOTAL_TABLES + 1) if n not in taken]

    if not available:
        return jsonify({
            "success": False,
            "message": "This time slot is fully booked. Please pick another time.",
        }), 409

    table_number = random.choice(available)

    # Find-or-create customer by email; update name/phone when provided
    customer = Customer.query.filter_by(customer_email=email).first()
    if customer:
        customer.customer_name = name
        if phone is not None:
            customer.phone_number = phone
    else:
        customer = Customer(
            customer_name=name,
            customer_email=email,
            phone_number=phone,
        )
        db.session.add(customer)
        db.session.flush()  # assign customer_id before creating reservation

    reservation = Reservation(
        customer_id=customer.customer_id,
        time_slot=time_slot,
        table_number=table_number,
        number_of_guests=guests,
    )
    db.session.add(reservation)
    db.session.commit()

    return jsonify({
        "success": True,
        "message": "Reservation confirmed!",
        "table_number": reservation.table_number,
        "reservation_id": reservation.reservation_id,
    }), 201


@api_bp.get("/reservations")
def list_reservations():
    """Return all reservations as JSON (useful for demos / DB inspection)."""
    reservations = Reservation.query.order_by(Reservation.time_slot).all()
    return jsonify([r.to_dict() for r in reservations])
