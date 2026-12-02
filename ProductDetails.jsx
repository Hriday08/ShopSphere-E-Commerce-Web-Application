import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AddToCartButton from '../components/AddToCartButton';
import ErrorMessage from '../components/ErrorMessage';
import { ChevronLeftIcon } from '../components/Icons';
import Loader from '../components/Loader';
import QuantitySelector from '../components/QuantitySelector';
import Rating from '../components/Rating';
import useProducts from '../hooks/useProducts';
import { capitalize, formatPrice } from '../utils/format';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error, loadProducts } = useProducts();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === Number(id));

  const backLink = (
    <Link to="/" className="back-link">
      <ChevronLeftIcon />
      Back to products
    </Link>
  );

  if (loading) {
    return (
      <div className="container page">
        {backLink}
        <Loader message="Loading product..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page">
        {backLink}
        <ErrorMessage message={error} onRetry={loadProducts} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container page">
        {backLink}
        <div className="empty-results">
          <h2>Product not found</h2>
          <p className="muted">This product doesn't exist or has been removed.</p>
          <Link to="/" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      {backLink}

      <div className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <Link to={`/?category=${encodeURIComponent(product.category)}`} className="details-category">
            {capitalize(product.category)}
          </Link>
          <h1>{product.title}</h1>
          <Rating rate={product.rating.rate} count={product.rating.count} />
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-description">{product.description}</p>

          <div className="details-actions">
            <QuantitySelector
              value={quantity}
              onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
              onIncrease={() => setQuantity((current) => current + 1)}
            />
            <AddToCartButton product={product} quantity={quantity} />
            <Link to="/cart" className="btn btn-outline">
              Go to cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
