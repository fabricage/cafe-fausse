# Café Fausse — Fine-Dining Restaurant Website

A full-stack web application for Café Fausse, a fictional fine-dining restaurant
in Washington, DC. Guests can browse the menu and gallery, learn about the
restaurant, subscribe to the newsletter, and book a table online.

## Tech Stack

| Layer    | Technology                                              |
|----------|---------------------------------------------------------|
| Frontend | React 18, Vite, react-router-dom, plain CSS             |
| Backend  | Flask, Flask-SQLAlchemy, Flask-CORS, python-dotenv      |
| Database | PostgreSQL (via psycopg2-binary)                        |

- Frontend dev server: `http://localhost:5173`
- Backend API: `http://localhost:5000`

## Architecture Overview

```
Browser (React)  --fetch-->  Flask API (/api/*)  --SQLAlchemy-->  PostgreSQL
```

- The React frontend is a single-page app with five routes (Home, Menu,
  Reservations, About, Gallery). Forms call the Flask JSON API.
- Flask uses an application factory (`create_app`), registers a Blueprint for
  all `/api` routes, enables CORS for the Vite origin, and creates tables on
  startup with `db.create_all()`.
- Reservations assign one of 30 tables at random for a given time slot. If all
  30 tables are taken, the API returns HTTP 409.

## Data Model

### `customers`
| Column             | Type         | Notes                          |
|--------------------|--------------|--------------------------------|
| customer_id        | Integer      | Primary key                    |
| customer_name      | String(120)  | NOT NULL                       |
| customer_email     | String(120)  | NOT NULL, UNIQUE               |
| phone_number       | String(20)   | Optional                       |
| newsletter_signup  | Boolean      | NOT NULL, default False        |
| created_at         | DateTime     | Default now                    |

### `reservations`
| Column             | Type         | Notes                                      |
|--------------------|--------------|--------------------------------------------|
| reservation_id     | Integer      | Primary key                                |
| customer_id        | Integer      | FK → customers.customer_id, NOT NULL       |
| time_slot          | DateTime     | NOT NULL                                   |
| table_number       | Integer      | NOT NULL (1–30)                            |
| number_of_guests   | Integer      | Optional                                   |
| created_at         | DateTime     | Default now                                |

## Local Setup — Step by Step

### 1. Create the PostgreSQL database

Using `psql` (or your preferred PostgreSQL client):

```bash
createdb cafe_fausse
# Or from psql:
# CREATE DATABASE cafe_fausse;
```

### 2. Configure environment variables

```bash
cd cafe-fausse/backend
cp .env.example .env
```

Edit `.env` and set your real PostgreSQL password:

```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/cafe_fausse
```

### 3. Install and run the backend

```bash
cd cafe-fausse/backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The API listens on `http://localhost:5000`. Tables are created automatically.

### 4. Seed demo reservations (optional, for the full-slot demo)

With the virtualenv still active and `.env` configured:

```bash
cd cafe-fausse/backend
python seed.py
```

This creates one demo customer and **29** reservations for
`2026-08-01 19:00` (tables 1–29). The next booking for that slot gets table 30;
a second attempt is rejected with 409. Safe to re-run (clears that slot first).

### 5. Install and run the frontend

In a **new** terminal:

```bash
cd cafe-fausse/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Demo Tips

To show the full booking flow in a recorded demo:

1. Run `python seed.py` so tables 1–29 are taken for `2026-08-01 19:00`.
2. On the Reservations page, book that same date/time — you should get table 30.
3. Submit one more reservation for the same slot — the API returns 409
   (“This time slot is fully booked…”) and the form shows that message inline.
4. Optionally call `GET http://localhost:5000/api/reservations` to inspect DB state.

## API Endpoints

| Method | Path                 | Purpose                                      |
|--------|----------------------|----------------------------------------------|
| GET    | `/api/health`        | Health check `{ "status": "ok" }`            |
| POST   | `/api/newsletter`    | Subscribe an email to the newsletter         |
| POST   | `/api/reservations`  | Create a reservation (assigns a table)       |
| GET    | `/api/reservations`  | List all reservations (demo / DB inspection) |

## Project Structure

```
cafe-fausse/
├── README.md
├── ai-tooling.md
├── staging.md
├── .gitignore
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── routes.py
│   ├── seed.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── components/
        ├── pages/
        └── styles/global.css
```
