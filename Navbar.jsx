import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useCart from '../hooks/useCart';
import useProducts from '../hooks/useProducts';
import { capitalize } from '../utils/format';
import { CartIcon, SearchIcon } from './Icons';
import './Navbar.css';

function Navbar() {
  const { totalItems } = useCart();
  const { categories } = useProducts();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  const isHome = pathname === '/';
  const urlSearch = searchParams.get('search') || '';
  const activeCategory = isHome ? searchParams.get('category') || 'all' : null;

  const [query, setQuery] = useState(urlSearch);

  // Keep the input in sync when the URL changes (for example, clicking the logo).
  useEffect(() => {
    setQuery(urlSearch);
  }, [urlSearch]);

  // Search as the user types. The search term is stored in the URL,
  // so the Home page can read it and results can be shared as a link.
  const handleSearchChange = (event) => {
    const value = event.target.value;
    setQuery(value);

    const params = new URLSearchParams(isHome ? searchParams : '');
    if (value.trim()) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    navigate({ pathname: '/', search: params.toString() }, { replace: isHome });
  };

  const getCategoryClass = (name) =>
    name === activeCategory ? 'category-link active' : 'category-link';

  return (
    <header className="navbar">
      <div className="container navbar-top">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true" />
          ShopSphere
        </Link>

        <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
          <SearchIcon />
          <input
            type="search"
            placeholder="Search products"
            aria-label="Search products"
            value={query}
            onChange={handleSearchChange}
          />
        </form>

        <Link to="/cart" className="cart-link" aria-label={`Cart, ${totalItems} items`}>
          <CartIcon />
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
      </div>

      <div className="category-bar">
        <nav className="container category-nav" aria-label="Product categories">
          <Link to="/" className={getCategoryClass('all')}>
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`/?category=${encodeURIComponent(category)}`}
              className={getCategoryClass(category)}
            >
              {capitalize(category)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
