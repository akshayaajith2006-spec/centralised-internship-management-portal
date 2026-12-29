import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function StaffDocuments() {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/documents')
      .then(response => setRows(response.data || []))
      .catch(err => setError(err.message || 'Unable to load documents.'))
  }, [])

  return (
    <div>
      <h2 className="mb-4">Student Documents</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr><th>Student</th><th>Uploaded on</th><th>Size</th><th>File</th></tr>
            </thead>
            <tbody>
              {rows.map(d => (
                <tr key={d.id}>
                  <td>{d.student || `User ${d.owner_id}`}</td>
                  <td>{new Date(d.created_at).toLocaleString()}</td>
                  <td>{Math.ceil(d.size / 1024)} KB</td>
                  <td>
                    <a className="btn btn-sm btn-primary" href={`/api/documents/${d.id}/download`}>
                      Download
                    </a>
                  </td>
                </tr>
              ))}
              {!rows.length && !error && <tr><td colSpan="4">No documents yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default StaffDocuments
