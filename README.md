# Voltra Electronics Store

A landing page for an electronics store, built with React, JavaScript, Vite and Tailwind CSS.

## Features

- A page for each category, plus a popular picks page
- Shopping cart saved in the browser
- Order by email
- Layout for desktop and mobile

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173/).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with Oxlint |

## Editing store content

Store details, products and categories are in `src/data.js`. The contact details there are sample values, so replace them before launch. Check product prices regularly.

## Product photos

Photos live in `public/images/products/` and are listed in `src/photos.js`. Products without an entry show "Photo coming soon". Sources appear on the `/credits` page.

This is a portfolio project, not a real shop. Some images belong to the product brands and retailers; replace them with licensed images before any commercial use.

## Deploying

The site uses page addresses such as `/laptops`, so configure your host to serve `index.html` for unknown paths.
