import pg from 'pg';
import { createLeadsHandler, createMemoryRateLimiter } from '../lib/leadsHandler.js';

const { Pool } = pg;

let pool = null;
if (process.env.DATABASE_URL) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.PGSSL === 'false' ? undefined : { rejectUnauthorized: false },
    max: Number(process.env.PGPOOL_MAX || 5),
    connectionTimeoutMillis: 5000,
  });
}

const rateLimiter = createMemoryRateLimiter();
const handler = createLeadsHandler({ pool, rateLimiter });

export default handler;
