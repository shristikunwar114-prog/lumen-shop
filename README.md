# Lumen · Curated Marketplace

A curated marketplace for design-conscious goods. Discover, collect, and check out in style.

Lumen is a single-page e-commerce demo built with **Vite**, **React**, and **Tailwind CSS**. It features a product catalog, product detail pages, a slide-out cart drawer, a full checkout flow, and an order confirmation page — all wrapped in a clean, modern UI.

## Features

- 🛍️ **Product catalog** with category filtering and search
- 📄 **Product detail pages** with image, description, and add-to-cart
- 🛒 **Slide-out cart drawer** with quantity controls
- 💳 **Checkout flow** with shipping and payment forms
- ✅ **Order confirmation** page after checkout
- 📱 **Responsive design** that works on mobile, tablet, and desktop
- 🎨 **Custom Tailwind theme** with an "ink" color palette

## Tech Stack

- [Vite](https://vitejs.dev/) — build tool and dev server
- [React 18](https://react.dev/) — UI library
- [React Router 6](https://reactrouter.com/) — client-side routing
- [Tailwind CSS 3](https://tailwindcss.com/) — utility-first styling
- [Lucide React](https://lucide.dev/) — icon set

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install dependencies

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The production build is emitted to the `dist/` directory.

### Preview the production build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/      # Reusable UI components (Header, Footer, ProductCard, CartDrawer, ScrollToTop)
├── pages/           # Route-level page components
├── context/         # React context providers (CartContext)
├── data/            # Static product catalog data
├── lib/             # Utility helpers (format.js)
├── App.jsx          # Root component with route definitions
├── main.jsx         # App entry point
└── index.css        # Global styles and Tailwind layers
```

## Routes

| Path                  | Page                  |
| --------------------- | --------------------- |
| `/`                   | Home                  |
| `/shop`               | All products          |
| `/shop/:category`     | Products by category  |
| `/product/:id`        | Product detail        |
| `/cart`               | Cart                  |
| `/checkout`           | Checkout              |
| `/order/:orderId`     | Order confirmation    |

## License

MIT
