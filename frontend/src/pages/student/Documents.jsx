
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

    const isPDF =
      selectedFile.type === 'application/pdf' ||
      selectedFile.name.toLowerCase().endsWith('.pdf')

    if (!isPDF) {
      setError('Invalid file type. Please select a PDF document only.')
      setFile(null)
      e.target.value = ''
      return
    }

    if (selectedFile.size > 2 * 1024 * 1024) {
      setError('This file exceeds 2 MB. Please choose a smaller PDF.')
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
      setError('Please choose a PDF document before uploading.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      setLoading(true)
      await api.post('/documents', formData)
      setMessage('Your PDF document has been uploaded successfully!')
      setFile(null)
      e.target.reset()
    } catch (err) {
      const errorCode = err.message?.toUpperCase()

      if (errorCode?.includes('PDF_ONLY')) {
        setError('Only PDF documents are accepted. Please select a PDF file.')
      } else {
        setError(err.message || 'Document upload failed. Please try again.')
      }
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
              Accepted format: PDF only. Maximum file size: 2 MB.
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
