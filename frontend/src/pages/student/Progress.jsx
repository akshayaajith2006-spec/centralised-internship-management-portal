
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Progress() {
  const [assignments, setAssignments] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [updates, setUpdates] = useState([])
  const [milestones, setMilestones] = useState([])
  const [progressText, setProgressText] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadAssignments = async () => {
      try {
        const response = await api.get('/assignments/me')
        const data = response.data || []

        setAssignments(data)

        if (data.length > 0) {
          setSelectedId(String(data[0].id))
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadAssignments()
  }, [])

  useEffect(() => {
    if (!selectedId) {
      setUpdates([])
      setMilestones([])
      return
    }

    const loadDetails = async () => {
      setError('')

      try {
        const [progressResponse, milestoneResponse] = await Promise.all([
          api.get(`/assignments/${selectedId}/progress`),
          api.get(`/assignments/${selectedId}/milestones`),
        ])

        setUpdates(progressResponse.data || [])
        setMilestones(milestoneResponse.data || [])
      } catch (err) {
        setError(err.message)
      }
    }

    loadDetails()
  }, [selectedId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (progressText.trim().length < 20) {
      setError('Please enter at least 20 characters.')
      return
    }

    try {
      setSubmitting(true)

      await api.post(`/assignments/${selectedId}/progress`, {
        progress_text: progressText.trim(),
      })

      setProgressText('')
      setSuccess('Progress update submitted successfully!')

      const response = await api.get(`/assignments/${selectedId}/progress`)
      setUpdates(response.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p>Loading progress details...</p>

  if (assignments.length === 0) {
    return (
      <div>
        <h2 className="mb-4">Project Progress</h2>
        <div className="card shadow-sm p-4 text-center">
          <h5>No Assigned Project</h5>
          <p className="text-muted mb-0">
            Progress updates will be available after a project is assigned.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-4">Project Progress</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card shadow-sm p-4 mb-4">
        <label className="form-label">Select Project</label>
        <select
          className="form-select mb-4"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {assignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>
              {assignment.title}
            </option>
          ))}
        </select>

        <h5>Submit Progress Update</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Describe Your Progress</label>
            <textarea
              className="form-control"
              rows="4"
              minLength={20}
              maxLength={500}
              value={progressText}
              onChange={(e) => setProgressText(e.target.value)}
              placeholder="Describe the work you have completed..."
              required
            />
            <small className="text-muted">
              {progressText.length}/500 characters
            </small>
          </div>

          <button
            className="btn-sage"
            type="submit"
            disabled={submitting || !selectedId}
          >
            {submitting ? 'Submitting...' : 'Submit Progress'}
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-4 mb-4">
        <h5 className="mb-3">My Progress Updates</h5>

        {updates.length === 0 ? (
          <p className="text-muted">No progress updates submitted yet.</p>
        ) : (
          updates.map((item) => (
            <div key={item.id} className="border rounded p-3 mb-3">
              <p className="mb-2">{item.progress_text}</p>

              <span className="badge bg-info">Submitted</span>

              {item.mentor_feedback && (
                <div className="mt-3 p-3 rounded bg-light">
                  <strong>Mentor Feedback</strong>
                  <p className="mb-0 mt-1">{item.mentor_feedback}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="card shadow-sm p-4">
        <h5 className="mb-3">Project Milestones</h5>

        {milestones.length === 0 ? (
          <p className="text-muted">No milestones added yet.</p>
        ) : (
          milestones.map((milestone) => (
            <div key={milestone.id} className="border-bottom py-3">
              <h6>{milestone.title}</h6>
              <small className="text-muted">
                Due date: {milestone.due_date || 'Not specified'}
              </small>
              <p className="mb-0 mt-2">
                Status: {milestone.is_done ? 'Completed' : 'Pending'}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Progress
