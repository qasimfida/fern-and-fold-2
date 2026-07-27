# Fern & Fold — User Management Dashboard (styled as an e-commerce clothing store)

A React + Redux Toolkit app that satisfies the assignment requirements while looking like a clothing storefront.

## How the requirements map to this app

| Requirement | Where it lives |
|---|---|
| Fetch users from JSONPlaceholder | `src/features/products/productsSlice.js` — `fetchProducts` thunk calls `GET https://jsonplaceholder.typicode.com/users` |
| Display in cards | `src/components/UserCard.jsx`, rendered in a grid in `App.jsx` |
| Search filter | `src/components/SearchBar.jsx` + filtering logic in `App.jsx` |
| Pagination | `src/components/Pagination.jsx` (6 items/page) |
| "View Details" | `src/components/ProductModal.jsx` — a full-screen popup, not a route |
| Reusable components | `UserCard`, `SearchBar`, `Button`, `Loader` (plus `Header`, `Pagination`, `CartDrawer`, `ProductModal`) |
| `useState` | Search term, pagination, modal state, cart drawer, size/qty pickers |
| `useEffect` | Fetching on mount, resetting page on search change, modal escape-key/scroll-lock handling |
| Props | Every component is driven by props (see each file) |
| API calls | `fetchProducts` async thunk, real network call, loading/error/success states |
| Redux Toolkit | `productsSlice` (server state) + `cartSlice` (client state), wired in `src/app/store.js` |

Each JSONPlaceholder user is deterministically turned into a "product" (garment name, fabric, price, sizes, stock) in `src/utils/productData.js` — same user always produces the same product, nothing is random per render.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

> Note: dependencies could not be installed in this sandbox (no network access here), so the build hasn't been run end-to-end in this environment. Every `.js`/`.jsx` file was validated with esbuild (parses cleanly) and all relative imports were checked to resolve — but please run `npm install && npm run dev` locally and let me know if anything needs a fix.

## Styling: Tailwind CSS

All styling now goes through Tailwind utility classes in each component/page, configured in `tailwind.config.js` with the brand's design tokens as theme colors (`linen`, `ink`, `clay`, `moss`, `bone`, `line`, etc.) and fonts (`font-display` = Fraunces, `font-body` = Inter). `src/index.css` is now just the three `@tailwind` directives plus a small `@layer base` for global resets — there's no more hand-written CSS file to keep in sync with the components.

## Project structure

```
src/
  app/store.js               # configureStore
  features/products/         # productsSlice (API + Redux Toolkit)
  features/cart/              # cartSlice
  utils/
    productData.js           # user -> product mapping
    figureIllustration.js    # generates the on-brand SVG figure per product
  components/                # Button, Loader, SearchBar, UserCard, Pagination,
                              # Header, Footer, Layout, ProductModal,
                              # ProductViewer3D, CartDrawer
  pages/                      # Home, Shop, About, Lookbook, Contact
  App.jsx                    # route definitions
  main.jsx
  index.css                  # @tailwind directives only
tailwind.config.js
postcss.config.js
```
