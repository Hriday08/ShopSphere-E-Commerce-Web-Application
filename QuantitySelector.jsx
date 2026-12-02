// The  -  1  +  control used on the details page and in the cart.
function QuantitySelector({ value, onDecrease, onIncrease }) {
  return (
    <div className="quantity">
      <button onClick={onDecrease} disabled={value <= 1} aria-label="Decrease quantity">
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button onClick={onIncrease} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
