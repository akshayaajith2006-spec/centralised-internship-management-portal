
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
        setError(err.message || 'Unable to load project details.')
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  const formatDate = (date) => {
    if (!date) return 'Not available'
    return new Date(date).toLocaleDateString('en-IN')
  }

  const getDuration = (start, end) => {
    if (!start || !end) return 'Not available'

    const days = Math.ceil(
      (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)
    ) + 1

    return days > 0 ? `${days} Days` : 'Not available'
  }

  const getProjectStatus = (project) => {
    const status = project.status?.toUpperCase()

    if (status === 'NOT_STARTED') {
      return {
        label: 'Not Started',
        message: 'Your project has been assigned, but work has not started yet. Please check your start date and wait for further instructions from your mentor.',
        badge: 'bg-warning text-dark',
      }
    }

    if (status === 'COMPLETED') {
      return {
        label: 'Completed',
        message: 'Congratulations! Your project has been completed.',
        badge: 'bg-success',
      }
    }

    if (status === 'IN_PROGRESS') {
      return {
        label: 'In Progress',
        message: 'Your project is currently in progress. Keep updating your work regularly.',
        badge: 'bg-primary',
      }
    }

    return {
      label: project.status || 'Status unavailable',
      message: 'Please contact your mentor if you need clarification about your project status.',
      badge: 'bg-secondary',
    }
  }

  if (loading) return <p>Loading project details...</p>

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  if (projects.length === 0) {
    return (
      <div>
        <h2 className="mb-4">My Assigned Project</h2>
        <div className="card shadow-sm border-0 p-4 text-center">
          <h5>No Project Assigned Yet</h5>
          <p className="text-muted mb-0">
            Your coordinator has not assigned a project yet.
            Your project details will appear here once an assignment is made.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-4">My Assigned Project</h2>

      {projects.map((project) => {
        const status = getProjectStatus(project)

        return (
          <div key={project.id} className="card shadow-sm border-0 p-4 mb-4">
            <div className="d-flex justify-content-between flex-wrap gap-2">
              <div>
                <h4>{project.title}</h4>
                <p className="text-muted">Assignment #{project.id}</p>
              </div>

              <span className={`badge align-self-start ${status.badge}`}>
                {status.label}
              </span>
            </div>

            <div className="alert alert-light border mt-3">
              {status.message}
            </div>

            <hr />

            <h5>Project Description</h5>
            <p>{project.description || 'No description available.'}</p>

            <div className="row g-3 mt-2">
              <div className="col-md-6">
                <div className="border rounded p-3 h-100">
                  <small className="text-muted">Assigned Mentor</small>
                  <h6 className="mt-2">
                    {project.mentor_email || 'Not assigned'}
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
        )
      })}
    </div>
  )
}

export default Project
