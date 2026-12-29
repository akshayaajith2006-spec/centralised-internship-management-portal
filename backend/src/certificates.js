const router = require('express').Router();
const crypto = require('crypto');
const PDFDocument = require('pdfkit');
const { rateLimit } = require('express-rate-limit');
const pool = require('./db');
const requireRole = require('./guard');
const { notify } = require('./notifications');

const staff = requireRole('coordinator', 'admin');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });
// the secret link code is rebuilt when needed; only its hash is stored
const tokenFor = (number) => crypto.createHmac('sha256', process.env.CERT_SECRET).update(number).digest('hex');
const hash = (token) => crypto.createHash('sha256').update(token).digest('hex');

const details = `SELECT c.id, c.certificate_number, c.revoked_at, a.student_id, s.name, p.title,
  DATE_FORMAT(p.start_date, '%d %b %Y') AS start_date, DATE_FORMAT(p.end_date, '%d %b %Y') AS end_date
  FROM certificates c JOIN project_assignments a ON a.id = c.assignment_id
  JOIN student_profiles s ON s.user_id = a.student_id JOIN projects p ON p.id = a.project_id`;

router.post('/assignments/:id/certificate', staff, async (req, res) => {
  const number = 'INT-' + crypto.randomBytes(6).toString('hex').toUpperCase();
  try {
    const [r] = await pool.execute(
      `INSERT INTO certificates (assignment_id, certificate_number, verification_token_hash, issued_by)
       SELECT id, ?, ?, ? FROM project_assignments WHERE id = ? AND status = 'completed'`,
      [number, hash(tokenFor(number)), req.session.userId, req.params.id]);
    if (!r.affectedRows) return fail(res, 409, 'NOT_COMPLETED');
    await notify('project_assignments', req.params.id, 'Your certificate is available on the Certificate page.');
    res.status(201).json({ success: true, data: { id: r.insertId, certificate_number: number } });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return fail(res, 409, 'ALREADY_ISSUED');
    throw e;
  }
});

router.get('/certificates/me', requireRole('student'), async (req, res) => {
  const [rows] = await pool.execute(`${details} WHERE a.student_id = ?`, [req.session.userId]);
  res.json({ success: true, data: rows });
});

router.get('/certificates/:id/download', requireRole('student', 'coordinator', 'admin'), async (req, res) => {
  const [[c]] = await pool.execute(`${details} WHERE c.id = ?`, [req.params.id]);
  const [[me]] = await pool.execute('SELECT role FROM users WHERE id = ?', [req.session.userId]);
  if (!c || (me.role === 'student' && c.student_id !== req.session.userId)) return fail(res, 404, 'NOT_FOUND');
  if (c.revoked_at) return fail(res, 410, 'REVOKED');

  const base = process.env.BASE_URL || 'http://localhost:5000';
  res.attachment(`${c.certificate_number}.pdf`);
  const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 60 });
  doc.pipe(res);
  doc.fontSize(30).text('Certificate of Internship', { align: 'center' }).moveDown(2);
  doc.fontSize(16).text('This certifies that', { align: 'center' }).moveDown();
  doc.fontSize(24).text(c.name, { align: 'center' }).moveDown();
  doc.fontSize(16).text(`completed the internship project "${c.title}"`, { align: 'center' });
  doc.text(`from ${c.start_date} to ${c.end_date}`, { align: 'center' }).moveDown(3);
  doc.fontSize(10).text(`Certificate number: ${c.certificate_number}`, { align: 'center' });
  doc.text(`Verify: ${base}/api/certificates/verify/${tokenFor(c.certificate_number)}`, { align: 'center' });
  doc.end();
});

// public: shows as little as possible
router.get('/certificates/verify/:token', rateLimit({ windowMs: 60000, limit: 30 }), async (req, res) => {
  const [[c]] = await pool.execute(`${details} WHERE c.verification_token_hash = ?`, [hash(req.params.token)]);
  if (!c) return fail(res, 404, 'INVALID_CERTIFICATE');
  res.json({ success: true, data: {
    valid: !c.revoked_at, certificate_number: c.certificate_number, name: c.name, project: c.title,
  } });
});

router.post('/certificates/:id/revoke', staff, async (req, res) => {
  const [r] = await pool.execute(
    'UPDATE certificates SET revoked_at = NOW() WHERE id = ? AND revoked_at IS NULL', [req.params.id]);
  if (!r.affectedRows) return fail(res, 409, 'NOT_ACTIVE');
  res.json({ success: true });
});

module.exports = router;