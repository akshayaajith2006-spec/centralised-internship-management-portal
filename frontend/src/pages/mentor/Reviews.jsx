import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Reviews() {
  const [items, setItems] = useState([])
  const [feedback, setFeedback] = useState({})
  const [recommend, setRecommend] = useState({})
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const list = (await api.get('/mentor/assignments')).data
      const full = await Promise.all(list.map(async a => ({
        ...a,
        updates: (await api.get(`/assignments/${a.id}/progress`)).data,
      })))
      setItems(full)
    } catch (err) {
      setError(err.message || 'Unable to load reviews.')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const submit = async (assignmentId, updateId) => {
    try {
      setError('')
      await api.post(`/assignments/${assignmentId}/feedback`, {
        update_id: updateId,
        feedback: feedback[updateId],
        recommend_completion: !!recommend[updateId],
      })
      await load()
    } catch (err) {
      setError(err.message || 'Unable to send feedback.')
    }
  }

  return (
    <div>
      <h2 className="mb-4">Student Progress Reviews</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {items.length === 0 && <p className="text-muted">No students assigned yet.</p>}

      {items.map(a => (
        <div className="card shadow-sm p-4 mb-3" key={a.id}>
          <h5>{a.student_name || a.student} - {a.title}</h5>
          <p>Status: {a.status}</p>
          {a.updates.length === 0 && <p className="text-muted">No progress submitted yet.</p>}

          {a.updates.map(u => (
            <div className="border-top pt-3 mt-2" key={u.id}>
              <p>{u.progress_text}</p>
              {u.mentor_feedback ? (
                <p className="text-success">Your feedback: {u.mentor_feedback}</p>
              ) : a.status !== 'completed' && (
                <>
                  <textarea
                    className="form-control mb-2"
                    rows="3"
                    placeholder="Enter your feedback"
                    value={feedback[u.id] || ''}
                    onChange={e => setFeedback({ ...feedback, [u.id]: e.target.value })}
                  />
                  <label className="d-block mb-2">
                    <input
                      type="checkbox"
                      className="form-check-input me-2"
                      checked={!!recommend[u.id]}
                      onChange={e => setRecommend({ ...recommend, [u.id]: e.target.checked })}
                    />
                    Recommend completion
                  </label>
                  <button
                    className="btn btn-primary"
                    disabled={!feedback[u.id]?.trim()}
                    onClick={() => submit(a.id, u.id)}
                  >
                    Submit Review
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Reviews
