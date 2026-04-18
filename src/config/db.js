import pg from 'pg';

const { Pool } = pg;

// Pakai link langsung biar gak pusing .env
const connectionString = 'postgresql://neondb_owner:npg_l93bVyYsAzRd@ep-broad-cherry-andpdcln-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require';

export const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('connect', () => {
  console.log('✅ AKHIRNYA CONNECT! Database berhasil terhubung.');
});

pool.on('error', (err) => {
  console.error('❌ DATABASE ERROR:', err.message);
});