
function Certificates() {
  const certificates = [
    {
      id: 1,
      student: 'Arun Kumar',
      domain: 'Web Development',
      certificateId: 'INTERN-2026-001',
      status: 'Verified',
    },
    {
      id: 2,
      student: 'Anjali S',
      domain: 'Cyber Security',
      certificateId: 'INTERN-2026-002',
      status: 'Pending',
    },
  ]

  return (
    <div>
      <h2 className="mb-4">Certificate Management</h2>

      <div className="card shadow-sm p-3">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Domain</th>
                <th>Certificate ID</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {certificates.map(item => (
                <tr key={item.id}>
                  <td>{item.student}</td>
                  <td>{item.domain}</td>
                  <td>{item.certificateId}</td>
                  <td>
                    <span className={`badge ${item.status === 'Verified' ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {item.status}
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

export default Certificates
