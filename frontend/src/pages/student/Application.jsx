
import { useState } from 'react'

function Application() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    department: '',
    internship: '',
    reason: '',
  })

  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!/^[A-Za-z\s.]+$/.test(form.fullName.trim())) {
      setError('Please enter a valid full name.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!form.department.trim()) {
      setError('Please enter your department.')
      return
    }

    if (!form.internship) {
      setError('Please select an internship domain.')
      return
    }

    if (form.reason.trim().length < 20) {
      setError('Please provide at least 20 characters explaining your reason.')
      return
    }

    setSubmitted(true)
  }

  return (
    <div>
      <h2 className="mb-4">Internship Application</h2>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {submitted && (
        <div className="alert alert-success">
          Application submitted successfully! Awaiting coordinator review.
        </div>
      )}

      <div className="card shadow-sm p-4">
        <form onSubmit={handleSubmit}>
          <fieldset disabled={submitted}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                className="form-control"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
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
                placeholder="Enter your email"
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
                placeholder="Enter your department"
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
              <label className="form-label">
                Why do you want this internship?
              </label>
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
              <small className="text-muted">
                {form.reason.length}/500 characters
              </small>
            </div>

            <button className="btn btn-primary" type="submit">
              Submit Application
            </button>
          </fieldset>
        </form>
      </div>

    </div>
  )
}

export default Application
