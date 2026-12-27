const router = require('express').Router();
const pool = require('./db');
const requireRole = require('./guard');

const student = requireRole('student');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });
const text = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const getProfile = async (id) => (await pool.execute(
  'SELECT name, student_number, course, institution, phone FROM student_profiles WHERE user_id = ?', [id]))[0][0];

router.get('/students/me', student, async (req, res) => {
  res.json({ success: true, data: (await getProfile(req.session.userId)) || null });
});

router.patch('/students/me', student, async (req, res) => {
  const id = req.session.userId;           // never from the browser
  const old = await getProfile(id);
  const p = { phone: null, ...old, ...req.body };
  if (!text(p.name, 100) || !text(p.student_number, 30) || !text(p.course, 100) ||
      !text(p.institution, 150) || (p.phone && !text(p.phone, 20))) return fail(res, 400, 'INVALID_INPUT');
  const values = [p.name, p.student_number, p.course, p.institution, p.phone || null, id];
  try {
    await pool.execute(old
      ? 'UPDATE student_profiles SET name=?, student_number=?, course=?, institution=?, phone=? WHERE user_id=?'
      : 'INSERT INTO student_profiles (name, student_number, course, institution, phone, user_id) VALUES (?,?,?,?,?,?)',
      values);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return fail(res, 409, 'STUDENT_NUMBER_TAKEN');
    throw e;
  }
  res.json({ success: true, data: await getProfile(id) });
});

router.post('/applications', student, async (req, res) => {
  const { area_of_interest, statement } = req.body || {};
  if (!text(area_of_interest, 100) || !text(statement, 2000)) return fail(res, 400, 'INVALID_INPUT');
  if (!(await getProfile(req.session.userId))) return fail(res, 409, 'PROFILE_REQUIRED');
  try {
    const [r] = await pool.execute(
      'INSERT INTO applications (student_id, area_of_interest, statement) VALUES (?,?,?)',
      [req.session.userId, area_of_interest, statement]);
    res.status(201).json({ success: true, data: { id: r.insertId, status: 'submitted' } });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return fail(res, 409, 'ALREADY_APPLIED');
    throw e;
  }
});

router.get('/applications/me', student, async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT id, area_of_interest, statement, status, decision_reason, submitted_at FROM applications WHERE student_id = ?',
    [req.session.userId]);
  res.json({ success: true, data: rows });
});

module.exports = router;