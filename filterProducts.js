// Applies the category filter, the search term and the sort order.
export function filterAndSortProducts(products, { search, category, sortBy }) {
  let result = products;

  if (category !== 'all') {
    result = result.filter((product) => product.category === category);
  }

  const term = search.trim().toLowerCase();
  if (term) {
    result = result.filter((product) => product.title.toLowerCase().includes(term));
  }

  if (sortBy === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return result;
}
