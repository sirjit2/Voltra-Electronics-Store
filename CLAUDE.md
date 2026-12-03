# Voltra Electronics Store

A portfolio project, not a real shop. React with plain JavaScript (no TypeScript), Vite, Tailwind CSS, React Router and Motion.

## Commands

Frontend commands run inside `frontend/`. The backend (Express, `backend/src/server.js`, port 4000) starts with `npm run dev` inside `backend/`. It uses PostgreSQL; `npm run db:seed` imports products from the frontend. Never print or commit `backend/.env`. The frontend loads products from `/api/products` (`frontend/src/catalog.js`, proxied by Vite to port 4000).

- `npm run dev` starts the site (usually http://localhost:5173/)
- `npm run build` creates the production build
- `npm run lint` runs Oxlint

## Where things are

- `backend/db/products.json`: products and prices (Nepali rupees), one entry per model with its `variants`; apply with `npm run db:seed`
- `frontend/src/variants.js` and `frontend/src/pages/Product.jsx`: version and colour choices
- `frontend/src/data.js`: store details and categories
- `frontend/src/photos.js` and `frontend/public/images/products/`: one image per product
- `frontend/src/pages/`: one file per page; `Listing.jsx` covers the categories without their own page
- `frontend/src/components/PageLayout.jsx`: layout shared by all inner pages
- `frontend/src/components/Header.jsx`: nav bar

## Design choices

- Inner pages: white top with a large centred title, three product pictures, then category buttons on grey that show one group of products at a time (`ProductTabs.jsx`). Keep it simple.
- No photo banners on inner pages and no Home button; the logo links home. Product pages have a Back button.
- Every page must work from 320px wide up. On phones the home page category tiles and popular picks swipe sideways, other product grids show two per row, and the spotlight reads heading, photo, description.
- The site should be well animated, and respect reduced motion.
- Mostly black and white, with no purple. Lime green is used only for the Voltra logo and the footer "Not sure which one fits you?" box.
- Nav bar: Laptops, Apple, Audio, Accessories, Console, Contact. It shows the logo on every page, hides on scrolling down and returns on scrolling up.
- The Console page has consoles and VR only, no gaming laptops.
- No description line under page titles.
- Apple products and prices come from Evo Store.
- One card per model, showing the starting price; clicking it opens `/product/:id` to choose version and colour. Different models (Pro, Pro Max) are separate cards. At most about 4 choices per option. Never invent prices or colours.
- Apple products appear only on the Apple page; `inCategory` and popular picks leave them out.
- Aim for at least 10 products in each group.
- The Laptops page excludes MacBooks, which are on the Apple page.
- The home page shows popular picks without category filter buttons.
- Product pictures are real, distinct PNG product shots (official ones where possible), with transparent backgrounds.
- Accessories covers keyboards, mice, mouse pads and webcams.

## Git

- Remote: https://github.com/sirjit2/Voltra-Electronics-Store (branch `main`)
- Commit or push only when asked.
- Never add a `Co-Authored-By: Claude` line or any other Claude attribution to commits or pull requests.
- Do not push the local branch `backup-before-rewrite`.
