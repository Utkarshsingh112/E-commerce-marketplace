import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { cartStore } from '../stores/CartStore';
import { CartItem } from '../types';
import { getProductImageUrl } from '../utils/image';


const CartItemRow = ({ item }: { item: CartItem }) => {
  const [imgError, setImgError] = useState(false);
  const imageUrl = getProductImageUrl(item.product, imgError, 200);

  return (
    <li className="cart-item-row">
      <Link to={`/product/${item.product.id}/details`} aria-label={`View ${item.product.title}`}>
        <img
          src={imageUrl}
          alt={item.product.title}
          className="cart-item-img"
          onError={() => setImgError(true)}
        />
      </Link>

      <div className="cart-item-info">
        <span className="cart-item-cat">{item.product.category?.name}</span>
        <Link to={`/product/${item.product.id}/details`}>
          <span className="cart-item-title">{item.product.title}</span>
        </Link>
        <span className="cart-item-price">${item.product.price} each</span>
      </div>

      <div className="cart-item-right">
        <span className="cart-item-total">
          ${(item.product.price * item.quantity).toFixed(2)}
        </span>

        <div className="cart-qty-wrapper">
          <button
            className="qty-btn"
            onClick={() => cartStore.updateQuantity(item.product.id, item.quantity - 1)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="qty-num">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => cartStore.updateQuantity(item.product.id, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          className="remove-btn"
          onClick={() => cartStore.removeItem(item.product.id)}
          aria-label={`Remove ${item.product.title} from cart`}
        >
          Remove
        </button>
      </div>
    </li>
  );
};

// Main Cart Page Entry
const CartPage = observer(() => {
  const { items, totalItems, totalPrice } = cartStore;

  if (items.length === 0) {
    return (
      <main className="cart-page-container empty-cart page-enter">
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
        <h1 className="cart-title" style={{ marginBottom: '0.5rem' }}>Your cart is empty</h1>
        <p className="cart-subtitle" style={{ marginBottom: '2rem' }}>
          Looks like you haven't added anything yet.
        </p>
        <Link to="/" className="browse-btn">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="cart-page-container page-enter">
      <header className="cart-header">
        <h1 className="cart-title">
          My Cart
          <span>({totalItems})</span>
        </h1>
        <p className="cart-subtitle">Review your selected items below</p>
      </header>

      <ul className="cart-items-list" aria-label="Cart items">
        {items.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </ul>

      <section className="summary-container" aria-label="Order summary">
        <h2 className="summary-title">Order Summary</h2>

        <div className="summary-row">
          <span>Items ({totalItems})</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>Shipping</span>
          <span style={{ color: 'var(--success)' }}>Free</span>
        </div>

        <div className="summary-total-row">
          <span>Total</span>
          <span style={{ color: 'var(--accent)' }}>${totalPrice.toFixed(2)}</span>
        </div>

        <button className="checkout-btn" onClick={() => alert('Checkout coming soon!')}>
          Proceed to Checkout
        </button>
        <button className="clear-cart-btn" onClick={() => cartStore.clearCart()}>
          Clear Cart
        </button>
      </section>
    </main>
  );
});

export default CartPage;