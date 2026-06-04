import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchProducts, fetchCategories } from '../services/api';
import { Product, Category } from '../types';

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'name_asc', label: 'Name: A → Z' },
  { value: 'name_desc', label: 'Name: Z → A' },
];

const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  const selectedCategoryId = searchParams.get('category') ? parseInt(searchParams.get('category')!, 10) : null;
  const selectedSort = searchParams.get('sort') || '';


  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        const junkCategories = ['miscellaneous', 'string', 'category_b', 'test qategory', 'surabaya1', 'others', 'testing', 'nuevo'];
        const filtered = data.filter((cat) => {
          const name = cat.name.toLowerCase().trim();
          return !junkCategories.some((junk) => name.includes(junk)) && name.length > 0;
        });
        setCategories(filtered);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    loadCategories();
  }, []);

  // Fetch products whenever category filters or sort directions change
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts(selectedCategoryId, selectedSort);
        setProducts(data);
      } catch (err) {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [selectedCategoryId, selectedSort]);

  const handleParamChange = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  return (
    <main className="home-container page-enter">
      <section className="hero-section">
        <h1 className="hero-title">
          Discover<br />
          <span style={{ color: 'var(--accent)' }}>Everything.</span>
        </h1>
        <p className="hero-subtitle">Browse our curated collection of products.</p>
      </section>

      {/* Filters bar */}
      <section aria-label="Filter and sort products">
        <div className="filters-bar">
          <span className="filter-label">Category:</span>
          <button
            className={`filter-chip ${!selectedCategoryId ? 'active' : ''}`}
            onClick={() => handleParamChange('category', null)}
            aria-pressed={!selectedCategoryId}
          >
            All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-chip ${selectedCategoryId === cat.id ? 'active' : ''}`}
              onClick={() => handleParamChange('category', String(cat.id))}
              aria-pressed={selectedCategoryId === cat.id}
            >
              {cat.name}
            </button>
          ))}

          <div className="divider" />

          <span className="filter-label">Sort:</span>
          <select
            className={`sort-select ${selectedSort ? 'active' : ''}`}
            value={selectedSort}
            onChange={(e) => handleParamChange('sort', e.target.value)}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {!loading && !error && (
        <p className="result-count">
          {products.length} {products.length === 1 ? 'product' : 'products'} found
        </p>
      )}

      {error && (
        <div className="error-container">
          <p>{error}</p>
          <button className="error-retry-btn" onClick={() => handleParamChange('sort', selectedSort)}>
            Try again
          </button>
        </div>
      )}

      <section aria-label="Products grid">
        <div className="product-grid">
          {loading ? (
            Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton" style={{ paddingTop: '100%' }} />
                <div className="skeleton-body">
                  <div className="skeleton" style={{ height: '12px', width: '40%' }} />
                  <div className="skeleton" style={{ height: '16px', width: '90%' }} />
                  <div className="skeleton" style={{ height: '16px', width: '70%' }} />
                  <div className="skeleton" style={{ height: '24px', width: '30%', marginTop: '0.5rem' }} />
                </div>
              </div>
            ))
          ) : (
            products.slice(0, 25).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default HomePage;