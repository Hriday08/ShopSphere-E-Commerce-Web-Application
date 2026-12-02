// All talking to the Fake Store API lives in this file,
// so the React components never need to know about URLs or fetch().

const API_URL = 'https://fakestoreapi.com/products';

export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
