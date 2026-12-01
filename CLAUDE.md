# Voltra Electronics Store

A portfolio project, not a real shop. React with plain JavaScript (no TypeScript), Vite, Tailwind CSS, React Router and Motion.

## Commands

- `npm run dev` starts the site (usually http://localhost:5173/)
- `npm run build` creates the production build
- `npm run lint` runs Oxlint

## Where things are

- `src/data.js`: store details, categories and products (prices in Nepali rupees)
- `src/photos.js` and `public/images/products/`: one image per product
- `src/pages/`: one file per page; `Listing.jsx` covers the categories without their own page
- `src/components/PageLayout.jsx`: layout shared by all inner pages
- `src/components/Header.jsx`: nav bar

## Design choices

- Inner pages: white top with a large centred title, three product pictures, then category buttons on grey that show one group of products at a time (`ProductTabs.jsx`). Keep it simple.
- No photo banners on inner pages and no Home button; the logo links home.
- Mostly black and white, with no purple. Lime green is used only for the Voltra logo and the footer "Not sure which one fits you?" box.
- Nav bar: Laptops, Apple, Audio, Accessories, Console, Contact. It shows the logo on every page, hides on scrolling down and returns on scrolling up.
- The Console page has consoles and VR only, no gaming laptops.
- No description line under page titles.
- Apple products and prices come from Evo Store (`src/appleProducts.js`).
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
