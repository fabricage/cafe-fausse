"""
SQLAlchemy models for Café Fausse.

Tables (graded schema — names and columns must match exactly):
  - customers
  - reservations
"""

from datetime import datetime

from flask_sqlalchemy import SQLAlchemy

# Shared SQLAlchemy instance; initialized in app.create_app()
db = SQLAlchemy()


class Customer(db.Model):
    """A guest who may reserve a table and/or join the newsletter."""

    __tablename__ = "customers"

    customer_id = db.Column(db.Integer, primary_key=True)
    customer_name = db.Column(db.String(120), nullable=False)
    customer_email = db.Column(db.String(120), nullable=False, unique=True)
    phone_number = db.Column(db.String(20), nullable=True)  # optional
    newsletter_signup = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # One customer can have many reservations
    reservations = db.relationship("Reservation", backref="customer", lazy=True)

    def to_dict(self):
        """Return a JSON-safe dictionary of this customer."""
        return {
            "customer_id": self.customer_id,
            "customer_name": self.customer_name,
            "customer_email": self.customer_email,
            "phone_number": self.phone_number,
            "newsletter_signup": self.newsletter_signup,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class Reservation(db.Model):
    """A booked table for a specific time slot."""

    __tablename__ = "reservations"

    reservation_id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(
        db.Integer, db.ForeignKey("customers.customer_id"), nullable=False
    )
    time_slot = db.Column(db.DateTime, nullable=False)
    table_number = db.Column(db.Integer, nullable=False)  # 1–30
    number_of_guests = db.Column(db.Integer, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        """Return a JSON-safe dictionary of this reservation."""
        return {
            "reservation_id": self.reservation_id,
            "customer_id": self.customer_id,
            "time_slot": self.time_slot.isoformat() if self.time_slot else None,
            "table_number": self.table_number,
            "number_of_guests": self.number_of_guests,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
