import express from 'express'
import { db } from './db.js'

const columns = 'id, name, category, tagline, price, image, caption, popular, variants'
const app = express()
const port = process.env.PORT || 4000

app.use(express.json())

// Confirms the server is running and can reach the database.
app.get('/api/health', async (request, response) => {
  await db.query('SELECT 1')
  response.json({ status: 'ok', database: 'connected' })
})

app.get('/api/categories', async (request, response) => {
  const result = await db.query('SELECT slug, name FROM categories ORDER BY name')
  response.json(result.rows)
})

// All products, or one category with /api/products?category=laptops
app.get('/api/products', async (request, response) => {
  const category = typeof request.query.category === 'string' ? request.query.category : null
  // $1 keeps the visitor's input separate from the SQL, which prevents SQL injection.
  const result = await db.query(
    `SELECT ${columns} FROM products WHERE $1::text IS NULL OR category = $1 ORDER BY position, name`,
    [category],
  )
  response.json(result.rows)
})

app.get('/api/products/:id', async (request, response) => {
  const result = await db.query(`SELECT ${columns} FROM products WHERE id = $1`, [request.params.id])
  if (result.rows.length === 0) return response.status(404).json({ error: 'Product not found' })
  response.json(result.rows[0])
})

// Express sends errors from any route here. Details stay in the terminal.
app.use((error, request, response, next) => {
  console.error(error.message)
  if (response.headersSent) return next(error)
  response.status(500).json({ error: 'Something went wrong' })
})

app.listen(port, (error) => {
  if (error) throw error
  console.log(`Voltra backend running on http://localhost:${port}`)
})
