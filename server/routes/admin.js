require('dotenv').config();
const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authenticateAdmin = require('../middleware/authMiddleware'); // ✅ Hal mar kaliya

const db = new sqlite3.Database('./database.db');
const JWT_SECRET = process.env.JWT_SECRET;

// 🔐 Admin Login - Set HttpOnly cookie
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email and password are required' });

  const sql = 'SELECT * FROM admin_users WHERE email = ?';
  db.get(sql, [email], (err, user) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    bcrypt.compare(password, user.password, (err, result) => {
      if (err) return res.status(500).json({ error: 'Error comparing passwords' });

      if (result) {
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

        res.cookie('token', token, {
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 24 * 60 * 60 * 1000,
        });

        return res.json({ success: true }); // ✅ sax
      } else {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
    });
  });
});

// 📨 Get all contact messages (Admin only)
router.get('/messages', authenticateAdmin, (req, res) => {
  console.log('📩 GET /messages hit by:', req.admin.email);
  db.all('SELECT * FROM contacts ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch messages' });
    res.json(rows);
  });
});

// 🗑️ Delete a contact message by ID (Admin only)
router.delete('/messages/:id', authenticateAdmin, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM contacts WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: 'Failed to delete message' });
    if (this.changes === 0) return res.status(404).json({ error: 'Message not found' });
    res.json({ message: 'Message deleted successfully' });
  });
});

// 🔒 Dashboard Route (Protected)
router.get('/dashboard', authenticateAdmin, (req, res) => {
  res.json({ message: `Welcome ${req.admin.email}` });
});

module.exports = router;
