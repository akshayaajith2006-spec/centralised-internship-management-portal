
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
    <div className="container py-4 certificate-page">
      <style>{`
        .certificate-sheet {
          background: #fff;
          border: 8px double #1e3a5f;
          outline: 2px solid #c5a45b;
          outline-offset: -16px;
          padding: 55px 40px;
          min-height: 520px;
          color: #263445;
        }

        .certificate-title {
          color: #1e3a5f;
          letter-spacing: 3px;
          font-family: Georgia, serif;
        }

        .certificate-name {
          color: #173b65;
          font-family: Georgia, serif;
          border-bottom: 2px solid #c5a45b;
          display: inline-block;
          padding: 0 25px 8px;
        }

        .certificate-details {
          max-width: 650px;
          margin: auto;
        }

        @media print {
          @page {
            size: landscape;
            margin: 12mm;
          }

          body {
            background: white !important;
          }

          .certificate-page {
            width: 100% !important;
            max-width: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .no-print {
            display: none !important;
          }

          .certificate-card {
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }

          .certificate-sheet {
            min-height: 175mm;
            break-inside: avoid;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>

      <h2 className="mb-4 no-print">My Certificate</h2>

      <div className="card shadow-sm p-3 certificate-card">
        <div className="certificate-sheet text-center">
          <h5 className="text-uppercase mb-3">
            {certificate.organization}
          </h5>

          <div className="mb-4">
            <span className="text-warning fs-2">✦</span>
          </div>

          <h1 className="certificate-title fw-bold mb-4">
            CERTIFICATE
          </h1>

          <h4 className="text-secondary mb-4">
            OF COMPLETION
          </h4>

          <p className="fs-5">
            This certificate is proudly presented to
          </p>

          <h2 className="certificate-name fw-bold my-4">
            {certificate.studentName}
          </h2>

          <div className="certificate-details">
            <p className="fs-5">
              For successfully completing the
            </p>

            <h4 className="fw-bold mb-3">
              {certificate.internship}
            </h4>

            <p>
              with a duration of <strong>{certificate.duration}</strong>
            </p>

            <p className="mt-3">
              In recognition of the successful completion of the internship
              programme.
            </p>
          </div>

          <div className="row mt-5">
            <div className="col-6">
              <hr className="w-75 mx-auto" />
              <p className="fw-bold mb-1">Coordinator</p>
              <small>Authorized Signature</small>
            </div>

            <div className="col-6">
              <hr className="w-75 mx-auto" />
              <p className="fw-bold mb-1">Issue Date</p>
              <small>{certificate.issueDate}</small>
            </div>
          </div>

          <p className="mt-4 small text-secondary">
            Certificate ID: {certificate.certificateId}
          </p>
        </div>

        <div className="text-center mt-4 no-print">
          <button
            className="btn btn-primary px-4"
            onClick={handlePrint}
          >
            Print / Save as PDF
          </button>

          <p className="text-muted small mt-2">
            Use the print window and select "Save as PDF" to save your certificate.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Certificate
