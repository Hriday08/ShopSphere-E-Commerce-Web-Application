export function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
