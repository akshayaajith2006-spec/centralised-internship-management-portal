require('dotenv').config();   
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('./db');
const session = require('express-session');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 1000,
  },
}));

app.use(['/api/auth/login', '/api/auth/register'],
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }));   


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
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const fail = () => res.status(401).json({
    success: false,
    error: { code: 'BAD_LOGIN', message: 'Wrong email or password' },
  });
  if (typeof email !== 'string' || typeof password !== 'string') return fail();

  try {
    const [rows] = await pool.execute(
      'SELECT id, password_hash, role FROM users WHERE email = ? AND is_active = TRUE',
      [email.toLowerCase()]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) return fail();

    req.session.regenerate((error) => {       // fresh session ID at login
      if (error) return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR' } });
      req.session.userId = user.id;
      req.session.role = user.role;
      res.json({ success: true, data: { id: user.id, role: user.role } });
    });
  } catch (error) {
    console.error(error.code);
    res.status(500).json({ success: false, error: { code: 'SERVER_ERROR' } });
  }
});

app.get('/api/auth/me', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ success: false, error: { code: 'NOT_LOGGED_IN' } });
  }
  res.json({ success: true, data: { id: req.session.userId, role: req.session.role } });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((error) => {
    if (error) return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR' } });
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});
const requireRole = (...roles) => async (req, res, next) => {
  const deny = (status, code) => res.status(status).json({ success: false, error: { code } });
  if (!req.session.userId) return deny(401, 'NOT_LOGGED_IN');

  try {
    // ask the database, so a disabled or changed account takes effect at once
    const [rows] = await pool.execute(
      'SELECT role FROM users WHERE id = ? AND is_active = TRUE',
      [req.session.userId]
    );
    if (!rows[0] || !roles.includes(rows[0].role)) return deny(403, 'FORBIDDEN');
    next();   // allowed, carry on to the route
  } catch (error) {
    console.error(error.code);
    deny(500, 'SERVER_ERROR');
  }
};

// temporary route to test the guard
app.get('/api/admin/ping', requireRole('coordinator', 'admin'), (req, res) => {
  res.json({ success: true });
});
app.listen(process.env.PORT, () => console.log('Server running'));