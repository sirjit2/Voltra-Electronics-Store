// Creates the tables and loads products.json and categories.json into the database.
// Safe to run again: existing rows are updated, not duplicated, and products
// that are no longer in products.json are removed.
import { readFile } from 'node:fs/promises'
import { db } from '../src/db.js'

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8')
const categories = JSON.parse(await read('./categories.json'))
const products = JSON.parse(await read('./products.json'))
const client = await db.connect()

try {
  // A transaction: either everything is saved or nothing is.
  await client.query('BEGIN')
  await client.query(await read('./schema.sql'))

  for (const category of categories) {
    await client.query(
      `INSERT INTO categories (slug, name) VALUES ($1, $2)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name`,
      [category.slug, category.name],
    )
  }

  for (const [position, product] of products.entries()) {
    await client.query(
      `INSERT INTO products (id, name, category, tagline, price, image, caption, popular, position, variants)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name, category = EXCLUDED.category, tagline = EXCLUDED.tagline,
         price = EXCLUDED.price, image = EXCLUDED.image, caption = EXCLUDED.caption,
         popular = EXCLUDED.popular, position = EXCLUDED.position, variants = EXCLUDED.variants`,
      [product.id, product.name, product.category, product.tagline, product.price, product.image, product.caption, product.popular, position, JSON.stringify(product.variants ?? [])],
    )
  }

  await client.query('DELETE FROM products WHERE NOT (id = ANY($1))', [products.map((product) => product.id)])

  await client.query('COMMIT')
  console.log(`Saved ${categories.length} categories and ${products.length} products.`)
} catch (error) {
  await client.query('ROLLBACK')
  console.error(`Nothing was saved: ${error.message}`)
  process.exitCode = 1
} finally {
  client.release()
  await db.end()
}
