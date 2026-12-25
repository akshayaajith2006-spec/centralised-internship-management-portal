const pool = require('./db');

const requireRole = (...roles) => async (req, res, next) => {
  const deny = (status, code) => res.status(status).json({ success: false, error: { code } });
  if (!req.session.userId) return deny(401, 'NOT_LOGGED_IN');

  try {
    const [rows] = await pool.execute(
      'SELECT role FROM users WHERE id = ? AND is_active = TRUE',
      [req.session.userId]
    );
    if (!rows[0] || !roles.includes(rows[0].role)) return deny(403, 'FORBIDDEN');
    next();
  } catch (error) {
    console.error(error.code);
    deny(500, 'SERVER_ERROR');
  }
};

module.exports = requireRole;