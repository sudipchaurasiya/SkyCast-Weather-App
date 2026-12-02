import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-symbol">S</span>
        <span>SkyCast</span>
      </NavLink>

      <div className="sidebar-label">MENU</div>

      <nav className="sidebar-links" aria-label="Main navigation">
        <NavLink to="/" end>
          <span className="nav-icon">⌂</span>
          <span>Weather Home</span>
        </NavLink>

        <NavLink to="/about">
          <span className="nav-icon">ⓘ</span>
          <span>About Project</span>
        </NavLink>

        <NavLink to="/contact">
          <span className="nav-icon">✉</span>
          <span>Contact Us</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-sun">☀</div>
        <p>Stay one step ahead of the weather.</p>
        <span>SkyCast · Weather made simple</span>
      </div>
    </aside>
  );
}

export default Navbar;
