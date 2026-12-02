import { Link } from 'react-router-dom';
import AddToCartButton from './AddToCartButton';
import Rating from './Rating';
import { capitalize, formatPrice } from '../utils/format';
import './ProductCard.css';

function ProductCard({ product }) {
  const productUrl = `/product/${product.id}`;

  return (
    <article className="product-card">
      <Link to={productUrl} className="product-card-image" tabIndex={-1}>
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <p className="product-card-category">{capitalize(product.category)}</p>
        <h3 className="product-card-title">
          <Link to={productUrl}>{product.title}</Link>
        </h3>
        <Rating rate={product.rating.rate} count={product.rating.count} />

        <div className="product-card-footer">
          <p className="product-card-price">{formatPrice(product.price)}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
