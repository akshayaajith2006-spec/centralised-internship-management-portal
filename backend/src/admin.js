const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');
const { notify } = require('./notifications');

const staff = requireRole('coordinator', 'admin');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });

router.get('/admin/applications', staff, async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const [rows] = await pool.query(
    `SELECT a.id, a.status, a.area_of_interest, a.statement, a.submitted_at,
            p.name, p.student_number, p.course, p.institution
     FROM applications a JOIN student_profiles p ON p.user_id = a.student_id
     ORDER BY a.submitted_at LIMIT 20 OFFSET ?`, [(page - 1) * 20]);
  res.json({ success: true, data: rows });
});

router.patch('/admin/applications/:id', staff, async (req, res) => {
  const { status, reason } = req.body || {};
  if (!['approved', 'rejected'].includes(status) ||
      (reason && (typeof reason !== 'string' || reason.length > 500)) ||
      (status === 'rejected' && !reason)) return fail(res, 400, 'INVALID_INPUT');

  const [r] = await pool.execute(
    `UPDATE applications SET status=?, decision_reason=?, reviewed_by=?, reviewed_at=NOW()
     WHERE id=? AND status IN ('submitted','under_review')`,
    [status, reason || null, req.session.userId, req.params.id]);
  if (r.affectedRows === 0) return fail(res, 409, 'NOT_PENDING');
  await notify('applications', req.params.id, `Your internship application was ${status}.`);
  res.json({ success: true });
});

router.get('/admin/summary', staff, async (req, res) => {
  const [rows] = await pool.query('SELECT status, COUNT(*) AS total FROM applications GROUP BY status');
  res.json({ success: true, data: rows });
});

router.get('/admin/mentors', staff, async (req, res) => {
  const [rows] = await pool.query("SELECT u.id, u.email, (SELECT COUNT(*) FROM project_assignments a WHERE a.mentor_id=u.id AND a.status<>'completed') AS students FROM users u WHERE u.role='mentor' AND u.is_active=TRUE");
  res.json({ success: true, data: rows });
});

router.get('/admin/unassigned-students', staff, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT a.student_id, p.name, a.area_of_interest FROM applications a
     JOIN student_profiles p ON p.user_id = a.student_id
     LEFT JOIN project_assignments pa ON pa.student_id = a.student_id
     WHERE a.status='approved' AND pa.id IS NULL`);
  res.json({ success: true, data: rows });
});

router.get('/admin/assignments', staff, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT a.id, a.status, s.name AS student, p.title AS project, p.id AS project_id, m.email AS mentor,
            c.id AS certificate_id, c.certificate_number, c.revoked_at
     FROM project_assignments a
     JOIN student_profiles s ON s.user_id = a.student_id
     JOIN projects p ON p.id = a.project_id
     JOIN users m ON m.id = a.mentor_id
     LEFT JOIN certificates c ON c.assignment_id = a.id
     ORDER BY a.id`);
  res.json({ success: true, data: rows });
});

module.exports = router;