import { api } from '../../services/api'
import { useEffect, useState } from 'react'

function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/admin/users')
      .then((response) =>
        setStudents((response.data || []).filter((user) => user.role === 'student'))
      )
      .catch((err) => setError(err.message || 'Unable to load students.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2 className="mb-4">Student Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Registered Students</h5>

        {loading && <p className="text-muted">Loading...</p>}
        {!loading && !error && students.length === 0 && (
          <p className="text-muted">No students registered yet.</p>
        )}

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.email}</td>
                  <td>{new Date(student.created_at).toLocaleDateString('en-IN')}</td>
                  <td>
                    <span className={student.is_active ? 'badge bg-success' : 'badge bg-secondary'}>
                      {student.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Students
