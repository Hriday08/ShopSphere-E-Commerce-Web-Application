# ShopSphere

ShopSphere is a responsive e-commerce web app built with React and Vite. It loads real product data from the [Fake Store API](https://fakestoreapi.com/), lets you search, filter and sort products, view product details, and manage a shopping cart that is saved in your browser.

This is a frontend-only project. There is no login, payment or backend.

## Features

- Home page with a hero banner and a responsive product grid
- Product cards with image, title, price, rating and an Add to cart button
- Search by product name (updates as you type)
- Category filtering from the navigation bar
- Sort by price: low to high or high to low
- Loading state and an error message with a Try again button
- Product details page with description, rating, category and quantity selection
- Shopping cart: increase, decrease and remove items, with live subtotal, shipping and total
- Cart saved in Local Storage, so it survives a page refresh
- Empty cart page and "No products found" state
- Responsive layout for desktop, tablet and mobile (CSS Grid and Flexbox)

## Technology stack

- React 19
- Vite
- JavaScript (ES6+)
- React Router
- HTML5 and CSS3 (no UI library)
- Fake Store API
- Local Storage

## Installation

You need [Node.js](https://nodejs.org/) version 20 or newer.

```bash
# 1. Install the dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # create a production build in the dist folder
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/    Reusable UI pieces (Navbar, ProductCard, CartItem, ...)
  pages/         One file per page (Home, ProductDetails, Cart, NotFound)
  context/       Global state: ProductsContext (API data) and CartContext (cart)
  hooks/         Small hooks that read from the contexts (useProducts, useCart)
  services/      API code (api.js)
  utils/         Helper functions (price formatting, filtering and sorting)
  App.jsx        Route definitions and page layout
  main.jsx       App entry point and providers
  index.css      Global styles, colors and shared classes
```

Each component or page has its own CSS file next to it.

## How it works

1. `ProductsContext` fetches the products once when the app starts and shares them with every page.
2. The Navbar writes the search text and the selected category into the URL (for example `/?category=electronics`). The Home page reads those values and filters the products.
3. `CartContext` keeps the cart items in state and copies them to Local Storage every time they change.
4. React Router switches between the pages without reloading the browser.

## Screenshots

Add your own screenshots to a `screenshots` folder and update these paths.

| Home page | Product details |
| --- | --- |
| ![Home page](screenshots/home.png) | ![Product details](screenshots/product-details.png) |

| Cart | Mobile view |
| --- | --- |
| ![Cart](screenshots/cart.png) | ![Mobile view](screenshots/mobile.png) |

## Credits

Product data and images are provided by the [Fake Store API](https://fakestoreapi.com/).
