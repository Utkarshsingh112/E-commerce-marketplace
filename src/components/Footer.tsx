import React from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react-lite'; // Modern MobX hook wrapper
import { cartStore } from '../stores/CartStore';

export const Footer = observer(() => {
  const { totalItems, totalPrice } = cartStore;
  const hasItems = totalItems > 0;

  return (
    <footer className="footer-container">
      <div className="footer-left">
        <div className="stat">
          <span>Items:</span>
          <span className="accent">{totalItems}</span>
        </div>
        <div className="divider" />
        <div className="stat">
          <span>Total:</span>
          <span className="accent">${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="footer-right">
        <span className="copyright">© 2026 Sembark Shop</span>
        <Link 
          to="/cart" 
          className={`cart-btn ${hasItems ? 'active' : 'disabled'}`}
          style={{ pointerEvents: hasItems ? 'auto' : 'none' }} // Only keep dynamic logic inline
        >
          View Cart
        </Link>
      </div>
    </footer>
  );
});

export default Footer;
