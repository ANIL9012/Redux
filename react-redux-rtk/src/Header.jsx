// Header.jsx
import React, { useState } from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="logo">
          Shop<span>Zone</span>
        </div>

        <div
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`navbar ${isMenuOpen ? "open" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </nav>

        <div className="header-right">
          <AddToCart />
        </div>
      </header>

      {isMenuOpen && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
}

export default Header;
