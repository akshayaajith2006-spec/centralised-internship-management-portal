import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function MentorDashboard() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/mentor/assignments')
      .then((response) => setRows(response.data || []))
      .catch((err) => setError(err.message || 'Unable to load dashboard.'))
  }, [])

  const list = rows || []
  const completed = list.filter((item) => item.status === 'completed').length

  const stats = [
    ['Assigned Students', new Set(list.map((item) => item.student_id)).size],
    ['Active Projects', list.length - completed],
    ['Completed Projects', completed],
  ]

  return (
    <div>
      <h2 className="mb-4">Mentor Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {!rows && !error && <p className="text-muted">Loading...</p>}
      {rows && (
        <div className="row g-3">
          {stats.map(([label, value]) => (
            <div className="col-sm-6 col-xl-3" key={label}>
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <p className="text-muted mb-2">{label}</p>
                  <h3 className="mb-0">{value}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MentorDashboard
