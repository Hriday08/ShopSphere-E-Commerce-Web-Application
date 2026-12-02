import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Hero from '../components/Hero';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProducts';
import { filterAndSortProducts } from '../utils/filterProducts';
import { capitalize } from '../utils/format';
import './Home.css';

function Home() {
  const { products, loading, error, loadProducts } = useProducts();
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('default');

  // Search and category come from the URL (the navbar sets them).
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';
  const isFiltering = search.trim() !== '' || category !== 'all';

  const visibleProducts = filterAndSortProducts(products, { search, category, sortBy });

  let title = 'All products';
  if (search.trim()) {
    title = `Results for “${search.trim()}”`;
  } else if (category !== 'all') {
    title = capitalize(category);
  }

  const showProducts = !loading && !error;

  return (
    <>
      {!isFiltering && <Hero products={products} />}

      <section className="container products-section" id="products">
        <div className="products-header">
          <div>
            <h2>{title}</h2>
            {showProducts && (
              <p className="muted">
                {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
                {search.trim() && category !== 'all' && ` in ${capitalize(category)}`}
              </p>
            )}
          </div>

          <label className="sort">
            <span>Sort by</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="default">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>

        {loading && <Loader message="Loading products..." />}

        {error && <ErrorMessage message={error} onRetry={loadProducts} />}

        {showProducts && visibleProducts.length === 0 && (
          <div className="empty-results">
            <h3>No products found</h3>
            <p className="muted">Try a different search word or pick another category.</p>
            <Link to="/" className="btn btn-primary">
              Show all products
            </Link>
          </div>
        )}

        {showProducts && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
