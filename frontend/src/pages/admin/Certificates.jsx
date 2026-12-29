import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Certificates() {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const response = await api.get('/admin/assignments')
      setRows(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load certificates.')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const act = async url => {
    try {
      setError('')
      await api.post(url, {})
      await load()
    } catch (err) {
      setError(err.message || 'Action failed.')
    }
  }

  const button = (label, style, onClick) => (
    <button className={`btn btn-sm ${style} me-2`} onClick={onClick}>{label}</button>
  )

  const actions = r => {
    if (r.certificate_id) {
      if (r.revoked_at) return 'Revoked'
      return (
        <>
          <a className="btn btn-sm btn-primary me-2" href={`/api/certificates/${r.certificate_id}/download`}>
            Download
          </a>
          {button('Revoke', 'btn-danger', () =>
            window.confirm('Revoke this certificate?') && act(`/certificates/${r.certificate_id}/revoke`))}
        </>
      )
    }
    if (r.status === 'completed') {
      return button('Issue Certificate', 'btn-success', () => act(`/assignments/${r.id}/certificate`))
    }
    if (r.status === 'submitted_for_review') {
      return button('Mark Completed', 'btn-warning', () => act(`/assignments/${r.id}/complete`))
    }
    return 'Waiting for mentor'
  }

  return (
    <div>
      <h2 className="mb-4">Certificate Management</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr><th>Student</th><th>Project</th><th>Certificate No.</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td>{r.student}</td>
                  <td>{r.project} (#{r.project_id})</td>
                  <td>{r.certificate_number || '-'}</td>
                  <td>{r.status}</td>
                  <td>{actions(r)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Certificates
