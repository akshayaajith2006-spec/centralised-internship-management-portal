
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Certificate() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchCertificates() {
      try {
        const res = await api.get('/certificates/me')
        setCertificates(res.data || [])
      } catch (err) {
        setError(err.message || 'Unable to load certificates.')
      } finally {
        setLoading(false)
      }
    }

    fetchCertificates()
  }, [])

  async function handleDownload(id) {
    try {
      const response = await fetch(`/api/certificates/${id}/download`, {
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Unable to download certificate.')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')

      link.href = url
      link.download = `certificate-${id}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <div className="container py-4">Loading certificates...</div>
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">My Certificates</h2>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {certificates.length === 0 ? (
        <div className="card p-4 text-center">
          <h5>No certificates available yet</h5>
          <p className="text-muted mb-0">
            Your certificate will appear here after successful internship completion and issuance.
          </p>
        </div>
      ) : (
        certificates.map((certificate) => (
          <div className="card shadow-sm p-4 mb-3" key={certificate.id}>
            <h5>{certificate.title || 'Internship Certificate'}</h5>

            <p className="mb-1">
              <strong>Certificate ID:</strong>{' '}
              {certificate.certificate_number}
            </p>

            <p className="mb-1">
              <strong>Name:</strong> {certificate.name}
            </p>

            <p className="mb-1">
              <strong>Start Date:</strong>{' '}
              {certificate.start_date || 'Not available'}
            </p>

            <p className="mb-3">
              <strong>End Date:</strong>{' '}
              {certificate.end_date || 'Not available'}
            </p>

            {certificate.revoked_at ? (
              <span className="badge bg-danger align-self-start">
                Revoked
              </span>
            ) : (
              <>
                <span className="badge bg-success align-self-start mb-3">
                  Valid
                </span>

                <button
                  className="btn btn-primary align-self-start"
                  onClick={() => handleDownload(certificate.id)}
                >
                  Download Certificate
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Certificate
