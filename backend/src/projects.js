const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');

const staff = requireRole('coordinator', 'admin');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });
const text = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const date = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) &&
  new Date(v).toISOString().startsWith(v);

function readProject(b = {}) {
  if (!text(b.title, 150) || !text(b.description, 2000) || !Number.isInteger(b.capacity) ||
      b.capacity < 1 || b.capacity > 1000 || !date(b.start_date) || !date(b.end_date) ||
      b.end_date < b.start_date) return null;
  return [b.title, b.description, b.capacity, b.start_date, b.end_date, b.active !== false];
}

router.get('/projects', staff, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM projects ORDER BY id');
  res.json({ success: true, data: rows });
});

router.post('/projects', staff, async (req, res) => {
  const p = readProject(req.body);
  if (!p) return fail(res, 400, 'INVALID_INPUT');
  const [r] = await pool.execute(
    'INSERT INTO projects (title, description, capacity, start_date, end_date, active) VALUES (?,?,?,?,?,?)', p);
  res.status(201).json({ success: true, data: { id: r.insertId } });
});

// to archive a project, send active: false (nothing is deleted)
router.put('/projects/:id', staff, async (req, res) => {
  const p = readProject(req.body);
  if (!p) return fail(res, 400, 'INVALID_INPUT');
  const [r] = await pool.execute(
    'UPDATE projects SET title=?, description=?, capacity=?, start_date=?, end_date=?, active=? WHERE id=?',
    [...p, req.params.id]);
  if (!r.affectedRows) return fail(res, 404, 'NOT_FOUND');
  res.json({ success: true });
});

router.post('/projects/:id/assignments', staff, async (req, res) => {
  const { student_id, mentor_id } = req.body || {};
  if (!Number.isInteger(student_id) || !Number.isInteger(mentor_id)) return fail(res, 400, 'INVALID_INPUT');

  const db = await pool.getConnection();
  try {
    await db.beginTransaction();
    // FOR UPDATE stops two people taking the last place at once
    const [[project]] = await db.execute(
      'SELECT capacity FROM projects WHERE id=? AND active=TRUE FOR UPDATE', [req.params.id]);
    const [[approved]] = await db.execute(
      "SELECT id FROM applications WHERE student_id=? AND status='approved'", [student_id]);
    const [[mentor]] = await db.execute(
      "SELECT id FROM users WHERE id=? AND role='mentor' AND is_active=TRUE", [mentor_id]);
    if (!project || !approved || !mentor) return fail(res, 409, 'NOT_ELIGIBLE');

    const [[used]] = await db.execute(
      "SELECT COUNT(*) AS n FROM project_assignments WHERE project_id=? AND status<>'completed'",
      [req.params.id]);
    if (used.n >= project.capacity) return fail(res, 409, 'PROJECT_FULL');

    const [r] = await db.execute(
      'INSERT INTO project_assignments (student_id, project_id, mentor_id, assigned_by) VALUES (?,?,?,?)',
      [student_id, req.params.id, mentor_id, req.session.userId]);
    await db.commit();
    res.status(201).json({ success: true, data: { id: r.insertId } });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return fail(res, 409, 'ALREADY_ASSIGNED');
    throw e;
  } finally {
    await db.rollback();   // does nothing after a commit
    db.release();
  }
});

const view = `SELECT a.id, a.student_id, (SELECT name FROM student_profiles WHERE user_id = a.student_id) AS student, a.status, p.title, p.description, p.start_date, p.end_date,
  m.email AS mentor_email FROM project_assignments a
  JOIN projects p ON p.id = a.project_id JOIN users m ON m.id = a.mentor_id`;

router.get('/assignments/me', requireRole('student'), async (req, res) => {
  const [rows] = await pool.execute(`${view} WHERE a.student_id = ?`, [req.session.userId]);
  res.json({ success: true, data: rows });
});

router.get('/mentor/assignments', requireRole('mentor'), async (req, res) => {
  const [rows] = await pool.execute(`${view} WHERE a.mentor_id = ?`, [req.session.userId]);
  res.json({ success: true, data: rows });
});
router.get('/admin/assignments', staff, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT a.id, a.student_id, s.name AS student_name, a.status, p.title, m.email AS mentor_email,
       c.id AS certificate_id, c.certificate_number, c.revoked_at
     FROM project_assignments a
     JOIN projects p ON p.id = a.project_id JOIN users m ON m.id = a.mentor_id
     LEFT JOIN student_profiles s ON s.user_id = a.student_id
     LEFT JOIN certificates c ON c.assignment_id = a.id
     ORDER BY a.id`);
  res.json({ success: true, data: rows });
});
module.exports = router;