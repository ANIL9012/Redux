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
        {/* LOGO */}
        <div className="logo">
          Shop<span>Zone</span>
        </div>

        {/* HAMBURGER MENU BUTTON - Mobile Only */}
        <div
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* NAVBAR - Desktop & Mobile */}
        <nav className={`navbar ${isMenuOpen ? "open" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </nav>

        {/* RIGHT SECTION */}
        <div className="header-right">
          {/* CART */}
          <AddToCart />
        </div>
      </header>

      {/* Overlay for mobile menu */}
      {isMenuOpen && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
}

export default Header;
