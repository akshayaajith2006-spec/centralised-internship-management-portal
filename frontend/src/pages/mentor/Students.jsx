import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function getDuration(start, end) {
  const days = Math.round((new Date(end) - new Date(start)) / 86400000) + 1
  return days > 0 ? `${days} Days` : '-'
}

function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/mentor/assignments')
      .then((response) => setStudents(response.data || []))
      .catch((err) => setError(err.message || 'Unable to load students.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2 className="mb-4">My Students</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p className="text-muted">Loading...</p>}
      {!loading && !error && students.length === 0 && (
        <p className="text-muted">No students assigned yet.</p>
      )}

      <div className="row g-3">
        {students.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="text-primary">{item.student || 'Name not added'}</h5>

                <p className="mb-2">
                  <strong>Project:</strong> {item.title}
                </p>

                <p className="mb-2">
                  <strong>Duration:</strong> {getDuration(item.start_date, item.end_date)}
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

export default Students
