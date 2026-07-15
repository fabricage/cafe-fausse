"""
Flask application factory for Café Fausse.

Run with:  python app.py
Listens on port 5000.
"""

import os

from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

from models import db
from routes import api_bp

# Load DATABASE_URL and other vars from .env (never commit .env)
load_dotenv()


def create_app():
    """Build and configure the Flask app (factory pattern)."""
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # Allow the Vite frontend (localhost:5173) to call this API
    CORS(app)

    db.init_app(app)

    # All API routes live under /api (see routes.py)
    app.register_blueprint(api_bp, url_prefix="/api")

    # Create tables if they do not exist yet
    with app.app_context():
        db.create_all()

    return app


if __name__ == "__main__":
    application = create_app()
    application.run(debug=True, port=5000)
