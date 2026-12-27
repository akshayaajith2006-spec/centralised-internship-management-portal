
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString('en-IN') : '-'
}

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [milestones, setMilestones] = useState([])
  const [milestoneTitle, setMilestoneTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loadingMilestones, setLoadingMilestones] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/mentor/assignments')
      .then(response => setProjects(response.data || []))
      .catch(err => setError(err.message || 'Unable to load projects.'))
      .finally(() => setLoading(false))
  }, [])

  const loadMilestones = async (assignmentId) => {
    try {
      setLoadingMilestones(true)
      setError('')
      const response = await api.get(
        `/assignments/${assignmentId}/milestones`
      )
      setMilestones(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load milestones.')
    } finally {
      setLoadingMilestones(false)
    }
  }

  const toggleMilestones = async (assignmentId) => {
    setMessage('')
    setError('')

    if (selectedId === assignmentId) {
      setSelectedId(null)
      return
    }

    setSelectedId(assignmentId)
    await loadMilestones(assignmentId)
  }

  const createMilestone = async (e) => {
    e.preventDefault()

    if (!milestoneTitle.trim() || !dueDate) {
      setError('Enter a milestone title and due date.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await api.post(`/assignments/${selectedId}/milestones`, {
        title: milestoneTitle.trim(),
        due_date: dueDate,
      })

      setMilestoneTitle('')
      setDueDate('')
      setMessage('Milestone created successfully.')
      await loadMilestones(selectedId)
    } catch (err) {
      setError(err.message || 'Unable to create milestone.')
    } finally {
      setSaving(false)
    }
  }

  const markDone = async (milestoneId) => {
    try {
      setSaving(true)
      setError('')
      setMessage('')

      await api.post(
        `/assignments/${selectedId}/milestones/${milestoneId}/done`,
        {}
      )

      setMessage('Milestone marked as completed.')
      await loadMilestones(selectedId)
    } catch (err) {
      setError(err.message || 'Unable to update milestone.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h2 className="mb-4">My Projects</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      {loading && <p>Loading projects...</p>}

      {!loading && projects.length === 0 && (
        <p className="text-muted">No projects assigned yet.</p>
      )}

      <div className="row g-3">
        {projects.map(item => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5>{item.title}</h5>
                <p className="text-muted">{item.description}</p>

                <p>
                  <strong>Student:</strong>{' '}
                  {item.student || 'Name not added'}
                </p>

                <p>
                  <strong>Dates:</strong>{' '}
                  {formatDate(item.start_date)} to {formatDate(item.end_date)}
                </p>

                <span className="badge bg-success">
                  {item.status || 'Assigned'}
                </span>

                <div className="mt-3">
                  <button
                    className="btn btn-sage btn-sm"
                    onClick={() => toggleMilestones(item.id)}
                  >
                    {selectedId === item.id
                      ? 'Hide Milestones'
                      : 'Manage Milestones'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedId !== null && (
        <div className="card shadow-sm border-0 mt-4">
          <div className="card-body">
            <h5 className="mb-3">Milestone Management</h5>

            <form onSubmit={createMilestone} className="mb-4">
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="form-label">Milestone Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={milestoneTitle}
                    onChange={e => setMilestoneTitle(e.target.value)}
                    placeholder="Enter milestone title"
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Due Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-3 d-flex align-items-end">
                  <button
                    type="submit"
                    className="btn btn-sage w-100"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Add Milestone'}
                  </button>
                </div>
              </div>
            </form>

            <h6>Milestone List</h6>

            {loadingMilestones ? (
              <p>Loading milestones...</p>
            ) : milestones.length === 0 ? (
              <p className="text-muted">No milestones created yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Milestone</th>
                      <th>Due Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {milestones.map(milestone => (
                      <tr key={milestone.id}>
                        <td>{milestone.title}</td>
                        <td>{formatDate(milestone.due_date)}</td>
                        <td>
                          <span className={`badge ${
                            milestone.is_done
                              ? 'bg-success'
                              : 'bg-warning text-dark'
                          }`}>
                            {milestone.is_done ? 'Completed' : 'Pending'}
                          </span>
                        </td>
                        <td>
                          {!milestone.is_done && (
                            <button
                              className="btn btn-sm btn-success"
                              disabled={saving}
                              onClick={() => markDone(milestone.id)}
                            >
                              Mark Done
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects
