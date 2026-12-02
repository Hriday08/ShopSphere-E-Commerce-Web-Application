import { createContext, useCallback, useEffect, useState } from 'react';
import { getProducts } from '../services/api';

export const ProductsContext = createContext(null);

// Loads the products once and shares them with every page.
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getProducts();
      setProducts(data);
    } catch {
      setError("We couldn't load the products. Check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Build the category list from the products we already have.
  const categories = [...new Set(products.map((product) => product.category))];

  const value = { products, categories, loading, error, loadProducts };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}
