const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /api/bookings
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, note } = req.body;

    // Basic server-side validation
    const errors = [];
    if (!name || !name.trim()) errors.push('Name is required');
    if (!email || !email.trim()) errors.push('Email is required');
    if (!date) errors.push('Date is required');
    if (!time) errors.push('Time is required');
    if (!guests || guests < 1 || guests > 20) errors.push('Guests must be 1-20');

    if (errors.length > 0) {
      return res.status(400).json({ ok: false, error: errors.join(', ') });
    }

    // Ensure date is not in the past
    const bookingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (bookingDate < today) {
      return res.status(400).json({ ok: false, error: 'Date cannot be in the past' });
    }

    const result = await db.query(
      `INSERT INTO bookings (name, email, phone, booking_date, booking_time, guests, note)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [name.trim(), email.trim().toLowerCase(), phone?.trim() || '', date, time, guests, note?.trim() || '']
    );

    res.status(201).json({ ok: true, booking: result.rows[0] });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ ok: false, error: 'Internal server error' });
  }
});

// GET /api/bookings/health
router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = router;