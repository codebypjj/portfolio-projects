# YOUR COFFEE SHOP: demo site
React + Vite + Tailwind CSS + Lucide. Fictional portfolio demo; all prices, hours, address and reviews are placeholders.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build in dist/

Customize: brand text in `src/App.jsx`, content and image URLs in `src/data.js`, colors/fonts in `tailwind.config.js`.
Routing is hash-based (`#/menu`), so it deploys to any static host with no server config.
Photos load from Unsplash; each image falls back to a neutral placeholder if it fails. Swap in licensed or client photos for real projects.
Forms validate client-side and show demo-only feedback; wire them to a backend or form service for production.
