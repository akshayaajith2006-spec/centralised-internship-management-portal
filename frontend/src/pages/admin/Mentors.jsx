import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function Mentors() {
  const [mentors, setMentors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/admin/mentors')
      .then((response) => setMentors(response.data || []))
      .catch((err) => setError(err.message || 'Unable to load mentors.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2 className="mb-4">Mentor Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Registered Mentors</h5>

        {loading && <p className="text-muted">Loading...</p>}
        {!loading && !error && mentors.length === 0 && (
          <p className="text-muted">No mentors yet.</p>
        )}

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Students</th>
              </tr>
            </thead>
            <tbody>
              {mentors.map((mentor) => (
                <tr key={mentor.id}>
                  <td>{mentor.id}</td>
                  <td>{mentor.email}</td>
                  <td>{mentor.students}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Mentors
