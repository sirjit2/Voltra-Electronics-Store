# Voltra Electronics Store

A landing page for an electronics store, built with React, JavaScript, Vite and Tailwind CSS.

## Features

- A page for each category, plus a popular picks page
- A page for each product, to choose its version and colour
- Shopping cart saved in the browser
- Order by email
- Layout for desktop and mobile

## Project structure

- `frontend/`: the website
- `backend/`: the API server (Express and PostgreSQL)

## Getting started

You need [Node.js](https://nodejs.org/) installed. Run the two parts in separate terminals.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173/).

Backend (needs [PostgreSQL](https://www.postgresql.org/)). Create a database named `voltra`, copy `backend/.env.example` to `backend/.env` and put your password in it. Then:

```bash
cd backend
npm install
npm run db:seed
npm run dev
```

`db:seed` creates the tables and loads the products. The website reads its products from the API, so keep the backend running.

| Route | Returns |
|---|---|
| `/api/health` | Server and database status |
| `/api/categories` | All categories |
| `/api/products` | All products, or one category with `?category=laptops` |
| `/api/products/:id` | One product |

## Frontend scripts

Run these inside `frontend/`.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with Oxlint |

## Editing store content

Products and prices are in `backend/db/products.json`; run `npm run db:seed` after changing them. Products deleted from the file are removed from the database too.

Each entry is one model. Its `variants` list holds the versions: `options` (such as Storage), `price`, `image` and `colors`. The entry's own `price` is the lowest of them, shown on the card. Store details and category tiles are in `frontend/src/data.js`.

## Product photos

Photos live in `frontend/public/images/products/` and are listed in `frontend/src/photos.js`. Products without an entry show "Photo coming soon". Sources appear on the `/credits` page.

This is a portfolio project, not a real shop. Some images belong to the product brands and retailers; replace them with licensed images before any commercial use.

## Deploying

The site uses page addresses such as `/laptops`, so configure your host to serve `index.html` for unknown paths. The backend and database must be hosted too, with `/api` requests sent to the backend.
