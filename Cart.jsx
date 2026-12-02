import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { CartIcon } from '../components/Icons';
import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/format';
import './Cart.css';

const FREE_SHIPPING_MINIMUM = 100;
const SHIPPING_COST = 5.99;

function Cart() {
  const { cartItems, totalItems, subtotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container empty-cart">
        <div className="empty-cart-icon">
          <CartIcon size={44} />
        </div>
        <h1>Your cart is empty</h1>
        <p className="muted">
          Products you add will show up here, and they stay saved even if you close the tab.
        </p>
        <Link to="/" className="btn btn-primary">
          Start shopping
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const amountToFreeShipping = FREE_SHIPPING_MINIMUM - subtotal;

  const handleClear = () => {
    if (window.confirm('Remove all items from your cart?')) {
      clearCart();
    }
  };

  return (
    <div className="container page">
      <div className="cart-header">
        <h1>Your cart</h1>
        <p className="muted">
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="cart-layout">
        <ul className="cart-items">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          {shipping > 0 && (
            <p className="summary-hint">
              Add {formatPrice(amountToFreeShipping)} more to get free shipping.
            </p>
          )}

          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
          <button className="link-button" onClick={handleClear}>
            Clear cart
          </button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
