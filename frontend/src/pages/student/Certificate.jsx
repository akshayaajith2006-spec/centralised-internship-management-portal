function Certificate() {
  const certificate = {
    studentName: 'Your Name',
    internship: 'Web Development Internship',
    organization: 'Saintgits College of Engineering',
    duration: '30 Days',
    certificateId: 'INT-2026-001',
    issueDate: '23 December 2026',
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">My Certificate</h2>

      <div className="card shadow p-4 text-center">
        <div
          className="border border-primary border-3 p-4"
          style={{ backgroundColor: '#fff', minHeight: '400px' }}
        >
          <h2 className="text-primary mb-4">
            CERTIFICATE OF COMPLETION
          </h2>

          <h5 className="text-secondary">
            This certificate is proudly presented to
          </h5>

          <h2 className="fw-bold my-4">
            {certificate.studentName}
          </h2>

          <p className="fs-5">
            for successfully completing the
          </p>

          <h4 className="text-primary">
            {certificate.internship}
          </h4>

          <p className="mt-3">
            Organization: {certificate.organization}
          </p>

          <p>
            Duration: {certificate.duration}
          </p>

          <div className="row mt-5">
            <div className="col-6">
              <p className="fw-bold">Coordinator</p>
              <hr />
              <small>Authorized Signature</small>
            </div>

            <div className="col-6">
              <p className="fw-bold">Issue Date</p>
              <hr />
              <small>{certificate.issueDate}</small>
            </div>
          </div>

          <p className="mt-4 text-muted">
            Certificate ID: {certificate.certificateId}
          </p>
        </div>

        <div className="mt-4">
          <button
            className="btn btn-primary"
            onClick={handlePrint}
          >
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default Certificate