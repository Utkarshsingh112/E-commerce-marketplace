import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { cartStore } from '../stores/CartStore';

const Navbar = observer(() => {
  const [scrolled, setScrolled] = useState(false);
  const totalItems = cartStore.totalItems;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`navbar-container ${scrolled ? 'scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <Link to="/" className="nav-logo" aria-label="Sembark Shop Home">
        SEMBARK<span>.shop</span>
      </Link>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          Products
        </NavLink>

        <Link
          to="/cart"
          className={`cart-badge ${totalItems > 0 ? 'has-items' : ''}`}
          aria-label={`Cart with ${totalItems} items`}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span>{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
});

export default Navbar;