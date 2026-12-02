import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar ${open ? "nav-open" : ""}`}>
      <Link to="/" className="nav-brand" onClick={closeMenu}>
        Prakash Bathula
      </Link>

      {/* Hamburger button — mobile only */}
      <button
        className="nav-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="nav-toggle-bar" />
        <span className="nav-toggle-bar" />
      </button>

      <nav className={`nav-links ${open ? "nav-links-open" : ""}`}>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/overview" onClick={closeMenu}>Overview</Link>
      </nav>
    </header>
  );
}