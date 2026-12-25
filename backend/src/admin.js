const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');

const staff = requireRole('coordinator', 'admin');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });

// the review queue, 20 per page
router.get('/admin/applications', staff, async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const [rows] = await pool.query(
    `SELECT a.id, a.status, a.area_of_interest, a.statement, a.submitted_at,
            p.name, p.student_number, p.course, p.institution
     FROM applications a JOIN student_profiles p ON p.user_id = a.student_id
     ORDER BY a.submitted_at LIMIT 20 OFFSET ?`, [(page - 1) * 20]);
  res.json({ success: true, data: rows });
});

// approve or reject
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
  res.json({ success: true });
});

module.exports = router;