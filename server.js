require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const bookingsRouter = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 3001;

// CORS – allow all origins (file://, localhost, etc.)
app.use(cors());

app.use(express.json());

// Routes
app.use('/api/bookings', bookingsRouter);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Auto-create the bookings table if it doesn't exist, then start listening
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

db.query(CREATE_TABLE_SQL)
  .then(() => {
    console.log('✅ bookings table ready');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to initialise database table:', err.message);
    process.exit(1);
  });
