import pg from 'pg'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing. Add it to backend/.env')
}

// A pool keeps connections open and reuses them.
export const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })
