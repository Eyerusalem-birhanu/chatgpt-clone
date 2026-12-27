import pg from 'pg'

const { Pool } = pg

// Neon (and most hosted Postgres) give you a single connection string.
// We prefer DATABASE_URL and fall back to discrete vars for local dev.
const db = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
    })
    : new Pool({
        host: process.env.DB_HOST || '127.0.0.1',
        port: Number(process.env.DB_PORT || 5432),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    })


export default db;