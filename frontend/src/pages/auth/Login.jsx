
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function Login() {
  const navigate = useNavigate()
  const { login, loading } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
  })

  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    try {
      if (!formData.email || !formData.password) {
        setError('Please enter your email and password.')
        return
      }

      const result = await login({
        email: formData.email,
        password: formData.password,
        role: formData.role,
      })

      const loggedInUser = result.user

      if (!loggedInUser) {
        throw new Error('Unable to log in.')
      }

      // coordinators use the same staff pages as admins
      const area = loggedInUser.role === 'coordinator' ? 'admin' : loggedInUser.role
      navigate(`/${area}/dashboard`)
    } catch (err) {
      setError(err.message || 'Login failed.')
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0">
            <div className="card-body p-4">

              <h3 className="text-center text-primary mb-4">
                Login
              </h3>

              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Login as
                  </label>

                  <select
                    name="role"
                    className="form-select"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="student">Student</option>
                    <option value="mentor">Mentor</option>
                    <option value="coordinator">Coordinator</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>

              </form>

              <p className="text-center mt-3 mb-0">
                Don't have an account?{' '}
                <Link to="/register">Register</Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
