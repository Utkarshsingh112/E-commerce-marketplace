import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { getProductImageUrl } from '../utils/image';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const [imgError, setImgError] = useState(false);
  const imageUrl = getProductImageUrl(product, imgError, 400);

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <Link to={`/product/${product.id}/details`} aria-label={`View ${product.title}`}>
        <div className="card-img-container">
          <img
            src={imageUrl}
            alt={product.title}
            className="card-img"
            onError={() => setImgError(true)}
          />
        </div>

        <div className="card-body">
          <p className="card-category">{product.category?.name || 'Product'}</p>
          <h2 className="card-title">{product.title}</h2>

          <div className="card-footer">
            <span className="card-price">${product.price}</span>
            <span className="card-btn">View Details →</span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;