import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // helper function to close mobile menu
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  };

  return (
    <div className="container">
      <div className="logo">
        <img src="wiedasmarine-logo.png" alt="Logo" />
      </div>

      {/* ✅ Hamburger Button */}
      <div
        className="hamburger"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* ✅ Navigation */}
      <div className={`nav ${mobileMenuOpen ? "open" : ""}`}>
        <ul>
          <li>
            <Link to="/" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>

          {/* Dropdown for Showroom */}
          <li
            className="dropdown"
            onMouseEnter={() => setOpenMenu("showroom")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="#">Showroom ▾</Link>
            {openMenu === "showroom" && (
              <ul className="dropdown-menu">
                <li><Link to="/showroom" onClick={closeMobileMenu}>Finance</Link></li>
                <li><Link to="/trade" onClick={closeMobileMenu}>Value Your Trade</Link></li>
                <li><Link to="/test-drive" onClick={closeMobileMenu}>Schedule Test Drive</Link></li>
                <li><Link to="/contact" onClick={closeMobileMenu}>Contact Us</Link></li>
              </ul>
            )}
          </li>

          {/* Dropdown for Service */}
          <li
            className="dropdown"
            onMouseEnter={() => setOpenMenu("service")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="#">Service ▾</Link>
            {openMenu === "service" && (
              <ul className="dropdown-menu">
                <li><Link to="/service" onClick={closeMobileMenu}>Service Department</Link></li>
                <li><Link to="/PartsDepartment" onClick={closeMobileMenu}>Parts Department</Link></li>
              </ul>
            )}
          </li>

          {/* Dropdown for Info */}
          <li
            className="dropdown"
            onMouseEnter={() => setOpenMenu("info")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="#">Info ▾</Link>
            {openMenu === "info" && (
              <ul className="dropdown-menu">
                <li><Link to="/AboutUs" onClick={closeMobileMenu}>About Us</Link></li>
                <li><Link to="/photos" onClick={closeMobileMenu}>Photos</Link></li>
                <li><Link to="/contact" onClick={closeMobileMenu}>Contact Us</Link></li>
              </ul>
            )}
          </li>

          <li>
            <Link to="/contact" onClick={closeMobileMenu}>
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className="address-sec">
        <a href="tel:8594792628" className="tel-no">
          859-479-BOAT(2628)
        </a>
        <Link to="/map-hours" className="map-hours">
          Map & Hours
        </Link>
      </div>
    </div>
  );
}

export default Header;
