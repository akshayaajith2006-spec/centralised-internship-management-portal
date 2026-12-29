import { useEffect, useState } from 'react'
import { api } from '../../services/api'

const empty = { student: '', project: '', mentor: '' }

function Assignments() {
  const [data, setData] = useState({ students: [], projects: [], mentors: [], records: [] })
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const [students, projects, mentors, records] = await Promise.all(
        ['/admin/unassigned-students', '/projects', '/admin/mentors', '/admin/assignments']
          .map(url => api.get(url))
      )
      setData({
        students: students.data,
        projects: projects.data.filter(p => p.active),
        mentors: mentors.data,
        records: records.data,
      })
    } catch (err) {
      setError(err.message || 'Unable to load assignments.')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const assign = async e => {
    e.preventDefault()
    try {
      setError('')
      setMessage('')
      await api.post(`/projects/${form.project}/assignments`, {
        student_id: Number(form.student),
        mentor_id: Number(form.mentor),
      })
      setForm(empty)
      setMessage('Student assigned successfully!')
      await load()
    } catch (err) {
      setError(err.message || 'Unable to assign student.')
    }
  }

  const dropdown = (key, label, options) => (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <select
        className="form-select"
        value={form[key]}
        onChange={e => setForm({ ...form, [key]: e.target.value })}
        required
      >
        <option value="">Choose {key}</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>{text}</option>
        ))}
      </select>
    </div>
  )

  return (
    <div>
      <h2 className="mb-4">Student & Mentor Assignment</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="card shadow-sm p-4 mb-4" onSubmit={assign}>
        <h5>Assign Student to Project</h5>
        {dropdown('student', 'Approved student', data.students.map(s => [s.student_id, s.name]))}
        {dropdown('project', 'Project', data.projects.map(p => [p.id, p.title + ' (#' + p.id + ')']))}
        {dropdown('mentor', 'Mentor', data.mentors.map(m => [m.id, m.email]))}
        <button className="btn btn-primary">Assign Project</button>
      </form>

      <div className="card shadow-sm p-3">
        <h5>Assignment Records</h5>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr><th>Student</th><th>Project</th><th>Mentor</th><th>Status</th></tr>
            </thead>
            <tbody>
              {data.records.map(r => (
                <tr key={r.id}>
                  <td>{r.student}</td>
                  <td>{r.project} (#{r.project_id})</td>
                  <td>{r.mentor}</td>
                  <td>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Assignments