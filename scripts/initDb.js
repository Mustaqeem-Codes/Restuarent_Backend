/**
 * Run this once to create the bookings table in PostgreSQL.
 * Usage: node scripts/initDb.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const db = require('../db');

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS bookings (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    phone         VARCHAR(50)  DEFAULT '',
    booking_date  DATE         NOT NULL,
    booking_time  TIME         NOT NULL,
    guests        INTEGER      NOT NULL CHECK (guests BETWEEN 1 AND 20),
    note          TEXT         DEFAULT '',
    created_at    TIMESTAMPTZ  DEFAULT NOW()
  );
`;

(async () => {
  try {
    await db.query(CREATE_TABLE_SQL);
    console.log('✅ bookings table created (or already exists).');
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to initialise database:', err.message);
    process.exit(1);
  }
})();
