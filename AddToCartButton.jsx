import { useEffect, useState } from 'react';
import useCart from '../hooks/useCart';

// Adds a product to the cart and briefly shows "Added" as feedback.
function AddToCartButton({ product, quantity = 1 }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  const handleClick = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  return (
    <button className={added ? 'btn btn-primary added' : 'btn btn-primary'} onClick={handleClick}>
      {added ? 'Added to cart' : 'Add to cart'}
    </button>
  );
}

export default AddToCartButton;
