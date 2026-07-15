import { NavLink } from "react-router-dom";

/**
 * Site navigation — Flexbox layout.
 * NavLink adds an "active" class to the current route for visual indication.
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          Café Fausse
        </NavLink>
        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/reservations">Reservations</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
