
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Project() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await api.get('/assignments/me')
        setProjects(response.data || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  const formatDate = (date) => {
    if (!date) return 'Not available'
    return new Date(date).toLocaleDateString()
  }

  const getDuration = (start, end) => {
    if (!start || !end) return 'Not available'

    const startDate = new Date(start)
    const endDate = new Date(end)
    const days = Math.ceil(
      (endDate - startDate) / (1000 * 60 * 60 * 24)
    ) + 1

    return days > 0 ? `${days} Days` : 'Not available'
  }

  if (loading) return <p>Loading project details...</p>

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (projects.length === 0) {
    return (
      <div>
        <h2 className="mb-4">My Assigned Project</h2>
        <div className="card shadow-sm p-4 text-center">
          <h5>No Project Assigned Yet</h5>
          <p className="text-muted mb-0">
            Your assigned project details will appear here once the coordinator assigns a project.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-4">My Assigned Project</h2>

      {projects.map((project) => (
        <div key={project.id} className="card shadow-sm p-4 mb-4">
          <div className="d-flex justify-content-between flex-wrap">
            <div>
              <h4>{project.title}</h4>
              <p className="text-muted">Assignment #{project.id}</p>
            </div>

            <span className="badge bg-success align-self-start">
              {project.status || 'Not available'}
            </span>
          </div>

          <hr />

          <h5>Project Description</h5>
          <p>{project.description || 'No description available.'}</p>

          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <div className="border rounded p-3 h-100">
                <small className="text-muted">Assigned Mentor</small>
                <h6 className="mt-2">
                  {project.mentor_email || 'Not Assigned'}
                </h6>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 h-100">
                <small className="text-muted">Duration</small>
                <h6 className="mt-2">
                  {getDuration(project.start_date, project.end_date)}
                </h6>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 h-100">
                <small className="text-muted">Start Date</small>
                <h6 className="mt-2">{formatDate(project.start_date)}</h6>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded p-3 h-100">
                <small className="text-muted">End Date</small>
                <h6 className="mt-2">{formatDate(project.end_date)}</h6>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Project
