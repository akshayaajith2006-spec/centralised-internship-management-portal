const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');

const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });

router.get('/admin/users', requireRole('admin'), async (req, res) => {
  const [rows] = await pool.query('SELECT id, email, role, is_active, created_at FROM users ORDER BY id');
  res.json({ success: true, data: rows });
});

router.patch('/admin/users/:id', requireRole('admin'), async (req, res) => {
  const { role, is_active } = req.body || {};
  if (!['student', 'coordinator', 'mentor', 'admin'].includes(role) || typeof is_active !== 'boolean') {
    return fail(res, 400, 'INVALID_INPUT');
  }
  // stops an admin locking themselves out
  if (Number(req.params.id) === req.session.userId) return fail(res, 409, 'CANNOT_CHANGE_SELF');
  const [r] = await pool.execute('UPDATE users SET role=?, is_active=? WHERE id=?', [role, is_active, req.params.id]);
  if (!r.affectedRows) return fail(res, 404, 'NOT_FOUND');
  res.json({ success: true });
});

// is this person allowed near this assignment?
const access = async (assignmentId, userId) => (await pool.execute(
  `SELECT a.status, me.role FROM project_assignments a JOIN users me ON me.id = ?
   WHERE a.id = ? AND (me.role IN ('coordinator','admin') OR a.student_id = me.id OR a.mentor_id = me.id)`,
  [userId, assignmentId]))[0][0];

const everyone = requireRole('student', 'mentor', 'coordinator', 'admin');
const managers = requireRole('mentor', 'coordinator', 'admin');

router.get('/assignments/:id/milestones', everyone, async (req, res) => {
  if (!(await access(req.params.id, req.session.userId))) return fail(res, 403, 'FORBIDDEN');
  const [rows] = await pool.execute(
    `SELECT id, title, DATE_FORMAT(due_date, '%Y-%m-%d') AS due_date, done_at
     FROM milestones WHERE assignment_id = ? ORDER BY due_date`, [req.params.id]);
  res.json({ success: true, data: rows });
});

router.post('/assignments/:id/milestones', managers, async (req, res) => {
  const { title, due_date } = req.body || {};
  if (typeof title !== 'string' || !title.trim() || title.length > 150 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(due_date) || isNaN(Date.parse(due_date))) return fail(res, 400, 'INVALID_INPUT');
  const a = await access(req.params.id, req.session.userId);
  if (!a) return fail(res, 403, 'FORBIDDEN');
  if (a.status === 'completed') return fail(res, 409, 'ALREADY_COMPLETED');
  const [r] = await pool.execute('INSERT INTO milestones (assignment_id, title, due_date) VALUES (?,?,?)',
    [req.params.id, title, due_date]);
  res.status(201).json({ success: true, data: { id: r.insertId } });
});

router.post('/assignments/:id/milestones/:milestoneId/done', managers, async (req, res) => {
  if (!(await access(req.params.id, req.session.userId))) return fail(res, 403, 'FORBIDDEN');
  const [r] = await pool.execute(
    'UPDATE milestones SET done_at = NOW() WHERE id = ? AND assignment_id = ? AND done_at IS NULL',
    [req.params.milestoneId, req.params.id]);
  if (!r.affectedRows) return fail(res, 409, 'NOT_PENDING');
  res.json({ success: true });
});

module.exports = router;