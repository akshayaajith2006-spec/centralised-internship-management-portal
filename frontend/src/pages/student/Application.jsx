
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Application() {
  const [form, setForm] = useState({
    internship: '',
    reason: '',
  })

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadApplications = async () => {
    try {
      const response = await api.get('/applications/me')
      setApplications(response.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadApplications()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSuccess('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.internship) {
      setError('Please select an internship domain.')
      return
    }

    if (form.reason.trim().length < 20) {
      setError('Please provide at least 20 characters.')
      return
    }

    try {
      setSubmitting(true)

      await api.post('/applications', {
        area_of_interest: form.internship,
        statement: form.reason.trim(),
      })

      setForm({ internship: '', reason: '' })
      setSuccess('Application submitted successfully!')
      await loadApplications()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h2 className="mb-4">Internship Application</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3">Apply for an Internship</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Internship Domain</label>
            <select
              className="form-select"
              name="internship"
              value={form.internship}
              onChange={handleChange}
              required
            >
              <option value="">Select domain</option>
              <option value="Web Development">Web Development</option>
              <option value="Cyber Security">Cyber Security</option>
              <option value="Data Science">Data Science</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="Software Development">Software Development</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="Cloud Computing & DevOps">Cloud Computing & DevOps</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="IoT & Embedded Systems">IoT & Embedded Systems</option>
              <option value="Blockchain Development">Blockchain Development</option>
              <option value="Networking & System Administration">Networking & System Administration</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Why do you want this internship?</label>
            <textarea
              className="form-control"
              name="reason"
              rows="4"
              value={form.reason}
              onChange={handleChange}
              minLength={20}
              maxLength={500}
              placeholder="Explain your interest (20–500 characters)"
              required
            />
            <small className="text-muted">{form.reason.length}/500 characters</small>
          </div>

          <button className="btn-sage" type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-4">
        <h5 className="mb-3">My Application History</h5>

        {loading ? (
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="text-muted">Not applied yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Domain</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Decision Reason</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>{app.area_of_interest}</td>
                    <td>
                      {app.submitted_at
                        ? new Date(app.submitted_at).toLocaleDateString()
                        : '—'}
                    </td>
                    <td>
                      <span className={`badge ${
                        app.status?.toLowerCase() === 'approved'
                          ? 'bg-success'
                          : app.status?.toLowerCase() === 'rejected'
                          ? 'bg-danger'
                          : 'bg-warning text-dark'
                      }`}>
                        {app.status || 'Pending'}
                      </span>
                    </td>
                    <td>{app.decision_reason || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Application
