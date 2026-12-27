import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString('en-IN') : '-'
}

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/mentor/assignments')
      .then((response) => setProjects(response.data || []))
      .catch((err) => setError(err.message || 'Unable to load projects.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2 className="mb-4">My Projects</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p className="text-muted">Loading...</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="text-muted">No projects assigned yet.</p>
      )}

      <div className="row g-3">
        {projects.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="text-primary">{item.title}</h5>
                <p className="text-muted">{item.description}</p>

                <p className="mb-2">
                  <strong>Student:</strong> {item.student || 'Name not added'}
                </p>

                <p className="mb-2">
                  <strong>Dates:</strong> {formatDate(item.start_date)} to {formatDate(item.end_date)}
                </p>

                <span className="badge bg-success">{item.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
