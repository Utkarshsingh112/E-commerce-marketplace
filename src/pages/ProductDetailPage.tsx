import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { fetchProductById } from '../services/api';
import { cartStore } from '../stores/CartStore';
import { Product } from '../types';
import { getProductImageUrl } from '../utils/image';

const ProductDetailPage = observer(() => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const productId = Number(id);
  const inCart = product ? cartStore.isInCart(product.id) : false;

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProductById(productId);
        setProduct(data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };

    if (productId) loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    cartStore.addItem(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <main className="detail-page-container page-enter">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <div className="detail-content">
          <div className="skeleton" style={{ paddingTop: '100%', borderRadius: '12px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '2rem' }}>
            <div className="skeleton" style={{ height: '16px', width: '40%' }} />
            <div className="skeleton" style={{ height: '40px', width: '85%' }} />
            <div className="skeleton" style={{ height: '40px', width: '70%' }} />
            <div className="skeleton" style={{ height: '20px', width: '25%', marginTop: '1rem' }} />
            <div className="skeleton" style={{ height: '60px', width: '100%' }} />
            <div className="skeleton" style={{ height: '60px', width: '100%' }} />
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="detail-page-container page-enter">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <div className="center-notice" style={{ color: 'var(--danger)' }}>
          <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Product not found</p>
          <button className="error-retry-btn" onClick={() => navigate('/')}>
            Return to home
          </button>
        </div>
      </main>
    );
  }

  const imageUrl = getProductImageUrl(product, imgError, 800);

  const addBtnClass = addedToCart
    ? 'add-to-cart-btn added'
    : inCart
      ? 'add-to-cart-btn in-cart'
      : 'add-to-cart-btn';

  return (
    <main className="detail-page-container page-enter">
      <button
        className="back-btn"
        onClick={() => navigate('/')}
        aria-label="Go back to product listing"
      >
        ← Back to Products
      </button>

      <div className="detail-content">
        <div className="detail-img-wrapper">
          <img
            src={imageUrl}
            alt={product.title}
            className="detail-img"
            onError={() => setImgError(true)}
          />
        </div>

        <div className="detail-info">
          <span className="category-tag">{product.category?.name || 'Product'}</span>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="action-group">
            <button
              className={addBtnClass}
              onClick={handleAddToCart}
              aria-label={addedToCart ? 'Added to cart!' : 'Add to My Cart'}
            >
              {addedToCart ? '✓ Added to Cart!' : inCart ? 'Add Again' : 'Add to My Cart'}
            </button>

            {inCart && (
              <button
                className="remove-from-cart-btn"
                onClick={() => cartStore.removeItem(product.id)}
                aria-label="Remove from cart"
              >
                Remove from Cart
              </button>
            )}
          </div>

          <div className="shipping-info-box">
            <p>🚚 Free shipping on orders over $570</p>
            <p style={{ marginTop: '0.5rem' }}>🔄 25-day return policy</p>
          </div>
        </div>
      </div>
    </main>
  );
});

export default ProductDetailPage;