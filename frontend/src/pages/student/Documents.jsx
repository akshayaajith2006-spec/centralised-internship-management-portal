
import { useState } from 'react'
import { api } from '../../services/api'

function Documents() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    setMessage('')
    setError('')

    if (!selectedFile) {
      setFile(null)
      return
    }

    if (selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are allowed.')
      setFile(null)
      e.target.value = ''
      return
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      setError('File size must not exceed 2 MB.')
      setFile(null)
      e.target.value = ''
      return
    }

    setFile(selectedFile)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (!file) {
      setError('Please select a PDF file.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      setLoading(true)
      await api.post('/documents', formData)
      setMessage('Document uploaded successfully!')
      setFile(null)
      e.target.reset()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 className="mb-2">My Documents</h2>
      <p className="text-muted mb-4">
        Upload your internship-related documents.
      </p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0 p-4">
        <h5 className="mb-3">Upload Document</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Choose PDF File</label>
            <input
              type="file"
              className="form-control"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />
            <small className="text-muted">
              PDF only. Maximum file size: 2 MB.
            </small>
          </div>

          {file && (
            <p className="small text-muted">
              Selected: {file.name}
            </p>
          )}

          <button
            type="submit"
            className="btn-sage"
            disabled={loading || !file}
          >
            {loading ? 'Uploading...' : 'Upload Document'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Documents
