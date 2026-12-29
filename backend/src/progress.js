const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');
const { notify } = require('./notifications');

const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });
const text = (v) => typeof v === 'string' && v.trim().length > 0 && v.length <= 2000;

// student submits progress on their own assignment
router.post('/assignments/:id/progress', requireRole('student'), async (req, res) => {
  const { progress_text } = req.body || {};
  if (!text(progress_text)) return fail(res, 400, 'INVALID_INPUT');
  const [own] = await pool.execute(
    "UPDATE project_assignments SET status='in_progress' WHERE id=? AND student_id=? AND status<>'completed'",
    [req.params.id, req.session.userId]);
  if (!own.affectedRows) return fail(res, 403, 'FORBIDDEN');
  const [r] = await pool.execute(
    'INSERT INTO progress_updates (assignment_id, progress_text) VALUES (?,?)',
    [req.params.id, progress_text]);
  res.status(201).json({ success: true, data: { id: r.insertId } });
});

// each person sees only what belongs to them; staff see all
router.get('/assignments/:id/progress', requireRole('student', 'mentor', 'coordinator', 'admin'), async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT u.* FROM progress_updates u
     JOIN project_assignments a ON a.id = u.assignment_id
     JOIN users me ON me.id = ?
     WHERE a.id = ? AND (me.role IN ('coordinator','admin') OR a.student_id = me.id OR a.mentor_id = me.id)
     ORDER BY u.id`, [req.session.userId, req.params.id]);
  res.json({ success: true, data: rows });
});

// only the assigned mentor can give feedback
router.post('/assignments/:id/feedback', requireRole('mentor'), async (req, res) => {
  const { update_id, feedback, recommend_completion } = req.body || {};
  if (!Number.isInteger(update_id) || !text(feedback)) return fail(res, 400, 'INVALID_INPUT');
  const [r] = await pool.execute(
    `UPDATE progress_updates u JOIN project_assignments a ON a.id = u.assignment_id
     SET u.mentor_feedback = ?, u.feedback_at = NOW(), a.status = ?
     WHERE u.id = ? AND a.id = ? AND a.mentor_id = ? AND a.status <> 'completed'`,
    [feedback, recommend_completion === true ? 'submitted_for_review' : 'in_progress',
      update_id, req.params.id, req.session.userId]);
  if (!r.affectedRows) return fail(res, 403, 'FORBIDDEN');
  await notify('project_assignments', req.params.id, recommend_completion === true
    ? 'Your mentor reviewed your progress and recommended completion.'
    : 'Your mentor reviewed your progress update.');
  res.json({ success: true });
});

// coordinator verifies: mentor recommended it and every update has feedback
router.post('/assignments/:id/complete', requireRole('coordinator', 'admin'), async (req, res) => {
  const id = req.params.id;
  // a project cannot be completed before its start date
  const [[early]] = await pool.execute(
    `SELECT a.id FROM project_assignments a JOIN projects p ON p.id = a.project_id
     WHERE a.id = ? AND p.start_date > CURDATE()`, [id]);
  if (early) return fail(res, 409, 'NOT_STARTED');
  const [r] = await pool.execute(
    `UPDATE project_assignments SET status='completed', completed_by=?, completed_at=NOW()
     WHERE id=? AND status='submitted_for_review'
     AND NOT EXISTS (SELECT 1 FROM progress_updates WHERE assignment_id=? AND mentor_feedback IS NULL)
     AND NOT EXISTS (SELECT 1 FROM milestones WHERE assignment_id=? AND done_at IS NULL)`,
    [req.session.userId, id, id, id]);
  if (!r.affectedRows) return fail(res, 409, 'NOT_ELIGIBLE');
  await notify('project_assignments', req.params.id, 'Your completion request was checked and approved.');
  res.json({ success: true });
});
module.exports = router;
