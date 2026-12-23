
import { useState } from 'react'

function Application() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    department: '',
    internship: '',
    reason: '',
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <h2 className="mb-4">Internship Application</h2>

      {submitted && (
        <div className="alert alert-success">
          Application submitted successfully! Awaiting coordinator review.
        </div>
      )}

      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              className="form-control"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Department</label>
            <input
              className="form-control"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            />
          </div>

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
              <option>Web Development</option>
              <option>Cyber Security</option>
              <option>Data Science</option>
              <option>Artificial Intelligence</option>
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
              required
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}

export default Application
