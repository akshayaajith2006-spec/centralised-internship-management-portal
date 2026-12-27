
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Applications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadApplications = async () => {
    try {
      setError('')
      const response = await api.get('/admin/applications?page=1')
      setApplications(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load applications.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const updateStatus = async (id, status) => {
    let reason = ''

    if (status === 'rejected') {
      reason = window.prompt('Enter the reason for rejection:')

      if (!reason || !reason.trim()) {
        return
      }
    }

    try {
      setUpdatingId(id)
      setError('')

      await api.patch(`/admin/applications/${id}`, {
        status,
        ...(status === 'rejected' && { reason: reason.trim() }),
      })

      await loadApplications()
    } catch (err) {
      setError(err.message || 'Unable to update application.')
    } finally {
      setUpdatingId(null)
    }
  }

  const pending = applications.filter(
    app => ['submitted', 'under_review'].includes(app.status)
  ).length

  const approved = applications.filter(
    app => app.status?.toLowerCase() === 'approved'
  ).length

  const rejected = applications.filter(
    app => app.status?.toLowerCase() === 'rejected'
  ).length

  return (
    <div>
      <h2 className="mb-4">Application Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mb-4">
        {[
          { title: 'All Applications', count: applications.length },
          { title: 'Pending', count: pending },
          { title: 'Approved', count: approved },
          { title: 'Rejected', count: rejected },
        ].map(item => (
          <div className="col-6 col-md-3" key={item.title}>
            <div className="card shadow-sm border-0 p-3">
              <h6>{item.title}</h6>
              <h3>{item.count}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="mb-3">Student Applications</h5>

          {loading ? (
            <p>Loading applications...</p>
          ) : applications.length === 0 ? (
            <p className="text-muted">No applications found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Internship Domain</th>
                    <th>Statement</th>
                    <th>Submitted</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map(app => (
                    <tr key={app.id}>
                      <td>{app.id}</td>
                      <td>{app.area_of_interest}</td>
                      <td>{app.statement}</td>
                      <td>
                        {app.submitted_at
                          ? new Date(app.submitted_at).toLocaleDateString()
                          : '—'}
                      </td>
                      <td>
                        <span className={`badge ${
                          app.status?.toLowerCase() === 'approved'
                            ? 'bg-success'
                            : app.status?.toLowerCase() === 'rejected'
                            ? 'bg-danger'
                            : 'bg-warning text-dark'
                        }`}>
                          {app.status || 'Pending'}
                        </span>
                      </td>
                      <td>
                        {['submitted', 'under_review'].includes(app.status) && (
                          <>
                            <button
                              className="btn btn-sm btn-success me-2"
                              disabled={updatingId === app.id}
                              onClick={() => updateStatus(app.id, 'approved')}
                            >
                              Approve
                            </button>

                            <button
                              className="btn btn-sm btn-danger"
                              disabled={updatingId === app.id}
                              onClick={() => updateStatus(app.id, 'rejected')}
                            >
                              Reject
                            </button>
                          </>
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
    </div>
  )
}

export default Applications
