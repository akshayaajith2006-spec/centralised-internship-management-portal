import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function AdminDashboard() {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/admin/summary')
      .then((response) => setRows(response.data || []))
      .catch((err) => setError(err.message || 'Unable to load dashboard.'))
  }, [])

  const count = (...statuses) =>
    (rows || [])
      .filter((row) => statuses.includes(row.status))
      .reduce((sum, row) => sum + Number(row.total), 0)

  const stats = [
    ['Total Applications', count('submitted', 'under_review', 'approved', 'rejected')],
    ['Pending Applications', count('submitted', 'under_review')],
    ['Approved Applications', count('approved')],
    ['Rejected Applications', count('rejected')],
  ]

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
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

export default AdminDashboard
