const router = require('express').Router();
const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const multer = require('multer');
const pool = require('./db');
const requireRole = require('./guard');

const folder = path.join(__dirname, '..', 'uploads');
const fail = (res, status, code) => res.status(status).json({ success: false, error: { code } });
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024, files: 1 } }).single('file');

router.post('/documents', requireRole('student'), (req, res, next) => {
  upload(req, res, (error) => (error ? fail(res, 400, 'BAD_UPLOAD') : next()));
}, async (req, res) => {
  // check the file's real first bytes, not just its name
  if (!req.file || req.file.buffer.subarray(0, 5).toString() !== '%PDF-') return fail(res, 400, 'PDF_ONLY');
  const key = crypto.randomUUID() + '.pdf';
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, key), req.file.buffer);
  const [r] = await pool.execute(
    "INSERT INTO uploaded_documents (owner_id, storage_key, file_type, size) VALUES (?,?,'application/pdf',?)",
    [req.session.userId, key, req.file.size]);
  res.status(201).json({ success: true, data: { id: r.insertId } });
});

const anyone = requireRole('student', 'mentor', 'coordinator', 'admin');
// students get their own files, mentors their own students' files, staff get all
const visible = `SELECT d.id, d.owner_id, s.name AS student, d.size, d.created_at, d.storage_key
  FROM uploaded_documents d
  JOIN users me ON me.id = ?
  LEFT JOIN student_profiles s ON s.user_id = d.owner_id
  WHERE (me.role IN ('coordinator','admin') OR d.owner_id = me.id
    OR (me.role = 'mentor' AND EXISTS (SELECT 1 FROM project_assignments a
      WHERE a.student_id = d.owner_id AND a.mentor_id = me.id)))`;

router.get('/documents', anyone, async (req, res) => {
  const [rows] = await pool.execute(`${visible} ORDER BY d.id DESC`, [req.session.userId]);
  res.json({ success: true, data: rows.map(({ storage_key, ...safe }) => safe) });
});

router.get('/documents/:id/download', anyone, async (req, res) => {
  const [[doc]] = await pool.execute(`${visible} AND d.id = ?`, [req.session.userId, req.params.id]);
  if (!doc) return fail(res, 404, 'NOT_FOUND');
  res.download(path.join(folder, doc.storage_key), `document-${doc.id}.pdf`);
});

module.exports = router;
