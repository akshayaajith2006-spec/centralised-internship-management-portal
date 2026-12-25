require('dotenv').config();   
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('./db');

const app = express();
app.use(express.json());      

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok' } });
});
app.get('/api/health/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');  
    res.json({ success: true, data: { database: 'connected' } });
  } catch (error) {
    console.error(error);           
    res.status(500).json({
      success: false,
      error: { code: 'DB_UNAVAILABLE', message: 'Database is not reachable' },
    });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body || {};

  // never trust what the browser sends
  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email) || email.length > 255 ||
      typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      success: false,
      error: { code: 'INVALID_INPUT', message: 'Enter a valid email and a password of 8 to 72 characters' },
    });
  }

  try {
    const hash = await bcrypt.hash(password, 12);   // scramble it
    const [result] = await pool.execute(
      'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email.toLowerCase(), hash]
    );
    res.status(201).json({ success: true, data: { id: result.insertId } });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        error: { code: 'EMAIL_TAKEN', message: 'That email is already registered' },
      });
    }
    console.error(error.code);
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: 'Something went wrong' } });
  }
});
app.listen(process.env.PORT, () => console.log('Server running'));