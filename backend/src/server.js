require('dotenv').config();   
const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('./db');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const { rateLimit } = require('express-rate-limit');

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
const allowedOrigins = ['http://localhost:5000', 'http://localhost:5173', process.env.RENDER_EXTERNAL_URL].filter(Boolean);
app.use(require('cors')({ origin: allowedOrigins, credentials: true }));

app.use((req, res, next) => {
  const origin = req.get('origin');
  if (req.method !== 'GET' && origin && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ success: false, error: { code: 'BAD_ORIGIN' } });
  }
  next();
});

app.use(session({
  store: new MySQLStore({ createDatabaseTable: false }, pool),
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
app.use((req, res, next) => {
  const before = req.session.userId;
  if (req.method !== 'GET') {
    res.on('finish', () => {
      const actor = before || req.session?.userId;
      if (!actor) return;
      pool.execute('INSERT INTO audit_logs (actor_id, action, outcome) VALUES (?,?,?)',
        [actor, `${req.method} ${req.originalUrl}`.slice(0, 255), res.statusCode])
        .catch((e) => console.error(e.code));
    });
  }
  next();
});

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


app.use('/api', require('./student'));
app.use('/api', require('./admin'));
app.use('/api', require('./projects'));
app.use('/api', require('./progress'));
app.use('/api', require('./certificates'));
app.use('/api', require('./documents'));
app.use('/api', require('./notifications'));
app.use('/api', require('./manage'));
const dist = require('path').join(__dirname, '../../frontend/dist');
app.use(express.static(dist));
app.use((req, res, next) => req.method === 'GET' && !req.path.startsWith('/api') ? res.sendFile('index.html', { root: dist }) : next());
app.use((error, req, res, next) => {
  console.error(error.type || error);
  res.status(error.status || 500).json({ success: false, error: { code: 'SERVER_ERROR' } });
});
app.listen(process.env.PORT, () => console.log('Server running'));