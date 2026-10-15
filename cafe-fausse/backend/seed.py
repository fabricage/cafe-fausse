"""
Seed script for Café Fausse demo reservations.

Creates one demo customer and 29 reservations for time slot
2026-10-20 19:00 using tables 1–29. That leaves only table 30 free so a
demo can show the 30th booking succeeding and the 31st being rejected (409).

Idempotent: clears reservations for that slot first, then re-inserts.

Usage (from the backend/ folder, with venv active and .env configured):
    python seed.py
"""

from datetime import datetime

from app import create_app
from models import Customer, Reservation, db

# Demo slot used in recorded demos — keep this in sync with your talk track
DEMO_SLOT = datetime(2026, 10, 20, 19, 0, 0)
DEMO_EMAIL = "demo@cafefausse.example"


def seed():
    app = create_app()
    with app.app_context():
        # Idempotent: remove any existing rows for this slot, then insert fresh
        Reservation.query.filter_by(time_slot=DEMO_SLOT).delete()
        db.session.commit()

        customer = Customer.query.filter_by(customer_email=DEMO_EMAIL).first()
        if not customer:
            customer = Customer(
                customer_name="Demo Guest",
                customer_email=DEMO_EMAIL,
                phone_number="2025550000",
                newsletter_signup=False,
            )
            db.session.add(customer)
            db.session.flush()

        # Tables 1–29 occupied; table 30 remains available
        for table in range(1, 30):
            db.session.add(
                Reservation(
                    customer_id=customer.customer_id,
                    time_slot=DEMO_SLOT,
                    table_number=table,
                    number_of_guests=2,
                )
            )

        db.session.commit()
        print(f"Seeded 29 reservations for {DEMO_SLOT.isoformat()} (tables 1–29).")


if __name__ == "__main__":
    seed()
