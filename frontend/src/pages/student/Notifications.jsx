import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Notifications() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    api
      .get('/notifications')
      .then((response) => {
        if (!active) return
        setItems(response.data || [])
        // mark as read after they have been shown
        api.post('/notifications/read').catch(() => {})
      })
      .catch((err) => active && setError(err.message || 'Unable to load notifications.'))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <h2 className="mb-4">Notifications</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-3">
        {loading && <p className="text-muted mb-0">Loading...</p>}
        {!loading && !error && items.length === 0 && (
          <p className="text-muted mb-0">No notifications yet.</p>
        )}

        {items.map((item) => (
          <div key={item.id} className="border-bottom py-3">
            <div>
              {item.message}
              {!item.is_read && <span className="badge bg-success ms-2">New</span>}
            </div>
            <small className="text-muted">
              {new Date(item.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Notifications
