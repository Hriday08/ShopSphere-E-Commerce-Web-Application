# 🛍️ ShopSphere – E-Commerce Web Application

ShopSphere is a responsive, frontend-only e-commerce web application built with React 19 and Vite. It fetches real product data from the Fake Store API and allows users to browse products, search by name, filter by category, sort by price, view product details, and manage a shopping cart with persistent storage.

## ✨ Features

### 🏠 Home Page
- Responsive product grid with reusable product cards.
- Hero banner with shopping navigation.
- Live product search by name.
- Category-based product filtering.
- Price sorting (low to high and high to low).
- Loading spinner and API error handling.
- Empty search results state.

### 📦 Product Details
- Detailed product information, including image, description, category, price, and rating.
- Quantity selector.
- Add-to-cart functionality with visual feedback.
- Navigation back to products or shopping cart.

### 🛒 Shopping Cart
- Add and remove products.
- Increase or decrease product quantities.
- Automatic subtotal and total calculation.
- Shipping calculation:
  - Free shipping on orders of $100 or more.
  - $5.99 shipping below $100.
- Clear cart with confirmation.
- Persistent cart using Browser Local Storage.
- Dedicated empty-cart page.

### 📱 Additional Features
- Responsive design for mobile and desktop.
- Navigation bar with cart item count.
- Custom 404 page.
- Scroll-to-top navigation behavior.
- Keyboard focus styles and reduced-motion support.
- API loading and error states with retry functionality.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| React Router | Client-side navigation |
| HTML5 | Page structure |
| CSS3 | Styling, Grid and Flexbox |
| Fake Store API | Product data |
| Local Storage | Persistent cart management |

## 🏗️ Project Architecture

ShopSphere follows a component-based architecture with separated pages, reusable components, shared state, custom hooks, and API services.

```text
shopsphere/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar
│   │   ├── Hero
│   │   ├── ProductCard
│   │   ├── CartItem
│   │   ├── AddToCartButton
│   │   ├── QuantitySelector
│   │   ├── Rating
│   │   ├── Loader
│   │   ├── ErrorMessage
│   │   ├── Footer
│   │   ├── Icons
│   │   └── ScrollToTop
│   │
│   ├── pages/
│   │   ├── Home
│   │   ├── ProductDetails
│   │   ├── Cart
│   │   └── NotFound
│   │
│   ├── context/
│   │   ├── ProductsContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── hooks/
│   │   ├── useProducts.js
│   │   └── useCart.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── utils/
│   │   ├── format.js
│   │   └── filterProducts.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## ⚙️ How It Works

### 1. Product Data Management
- Products are fetched from the Fake Store API.
- API requests are separated into `services/api.js`.
- ProductsContext manages product data, loading states, errors, and categories.
- React Context makes product information accessible across components.

### 2. Search, Filtering and Sorting
- Search is performed using product titles.
- Products can be filtered by category.
- Sorting supports ascending and descending price order.
- Search and category selections are synchronized with URL query parameters, making filtered views shareable and browser navigation-friendly.

### 3. Cart Management
CartContext manages shared cart state using React Context and provides functions for:

- `addToCart()`
- `increaseQuantity()`
- `decreaseQuantity()`
- `removeFromCart()`
- `clearCart()`

Cart data is stored in Local Storage and restored when the application reloads. Duplicate products are handled by increasing their existing quantity rather than adding another cart entry.

### 4. Routing
React Router manages navigation between:

| Route | Page |
|---|---|
| `/` | Home |
| `/product/:id` | Product Details |
| `/cart` | Shopping Cart |
| `*` | Not Found |

## 🎨 UI & Responsiveness

- Clean design using a deep teal and grey-green color palette.
- Plus Jakarta Sans typography.
- CSS Grid for product layouts.
- Flexbox for navigation, cart rows, and buttons.
- Responsive breakpoints for mobile, tablet, and desktop.
- Accessible keyboard focus indicators and reduced-motion support.

## 🚀 Getting Started

### Prerequisites
- Node.js 20 or newer
- npm

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd shopsphere
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Open in Browser

Visit:

```text
http://localhost:5173
```

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🌐 API Integration

ShopSphere uses the Fake Store API to retrieve product information.

**Products Endpoint:**

https://fakestoreapi.com/products

Product information includes titles, descriptions, categories, prices, images, and ratings.

## ⚠️ Project Limitations

- Frontend-only application with no custom backend.
- No user authentication or account management.
- No real payment gateway or checkout functionality.
- Product availability depends on the Fake Store API.
- No offline product fallback when the API is unavailable.

## 🔮 Future Enhancements

- Add a wishlist and recently viewed products.
- Implement a checkout and order confirmation flow.
- Add product reviews and ratings.
- Introduce dark mode.
- Implement product caching for offline access.
- Add unit tests for cart and filtering functionality.
- Deploy the application for public access.

## 📌 Project Objective

The objective of ShopSphere is to demonstrate practical frontend development skills through a responsive e-commerce application, focusing on reusable React components, state management, API integration, client-side routing, and persistent browser storage.
