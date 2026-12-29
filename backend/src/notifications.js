const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');

const anyone = requireRole('student', 'mentor', 'coordinator', 'admin');

// each person can only read their own notifications
router.get('/notifications', anyone, async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT id, message, is_read, created_at FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 50',
    [req.session.userId]);
  res.json({ success: true, data: rows });
});

router.post('/notifications/read', anyone, async (req, res) => {
  await pool.execute('UPDATE notifications SET is_read = TRUE WHERE user_id = ?', [req.session.userId]);
  res.json({ success: true });
});

// table is 'applications' or 'project_assignments'; the student on that row is notified
router.notify = async (table, id, message) => {
  try {
    await pool.execute(
      `INSERT INTO notifications (user_id, message) SELECT student_id, ? FROM ${table} WHERE id = ?`,
      [message, id]);
  } catch (error) {
    console.error(error.code); // a failed notification must not break the main action
  }
};

module.exports = router;
