import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaArrowRight } from "react-icons/fa";
import logo from "../assets/2.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-container">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <img src={logo} alt="PP Cabs Logo" />
          <div className="nav-logo-text">
            <h2>PP Cabs</h2>
            <span>Premium Travel Service</span>
          </div>
        </a>

        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#destinations" onClick={closeMenu}>Destinations</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#booking" onClick={closeMenu}>Booking</a>
          <a href="#reviews" onClick={closeMenu}>Reviews</a>
        </nav>

        <div className="nav-right">
          <a href="#booking" className="nav-btn">
            Book Now <FaArrowRight />
          </a>

          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;