import { Link } from 'react-router-dom';
import QuantitySelector from './QuantitySelector';
import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/format';
import './CartItem.css';

function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const productUrl = `/product/${item.id}`;

  return (
    <li className="cart-item">
      <Link to={productUrl} className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </Link>

      <div className="cart-item-info">
        <Link to={productUrl} className="cart-item-title">
          {item.title}
        </Link>
        <p className="muted">{formatPrice(item.price)} each</p>
        <button className="link-button" onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>

      <QuantitySelector
        value={item.quantity}
        onDecrease={() => decreaseQuantity(item.id)}
        onIncrease={() => increaseQuantity(item.id)}
      />

      <p className="cart-item-total">{formatPrice(item.price * item.quantity)}</p>
    </li>
  );
}

export default CartItem;
