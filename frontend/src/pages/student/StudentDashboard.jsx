
function StudentDashboard() {
  const student = {
    name: 'Student Name',
    domain: 'Web Development',
    mentor: 'Not Assigned',
    duration: '30 Days',
    progress: 0,
  }

  const stats = [
    {
      title: 'Application Status',
      value: 'Pending',
      color: 'warning',
      icon: '📋',
    },
    {
      title: 'Assigned Project',
      value: 'Not Assigned',
      color: 'primary',
      icon: '💻',
    },
    {
      title: 'Certificate Status',
      value: 'Not Available',
      color: 'secondary',
      icon: '🏆',
    },
  ]

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-4">
        <h2>Student Dashboard</h2>
        <p className="text-muted">
          Welcome back, {student.name}! Here's your internship overview.
        </p>
      </div>

      {/* Status Cards */}
      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <div className="col-md-4" key={item.title}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted">{item.title}</h6>
                    <h5 className={`text-${item.color} mb-0`}>
                      {item.value}
                    </h5>
                  </div>
                  <span className="fs-2">{item.icon}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Internship Details */}
      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-3">Internship Details</h5>

              <div className="border-bottom py-3">
                <small className="text-muted">Internship Domain</small>
                <h6>{student.domain}</h6>
              </div>

              <div className="border-bottom py-3">
                <small className="text-muted">Duration</small>
                <h6>{student.duration}</h6>
              </div>

              <div className="py-3">
                <small className="text-muted">Assigned Mentor</small>
                <h6>{student.mentor}</h6>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-3">Project Progress</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Overall Completion</span>
                <strong>{student.progress}%</strong>
              </div>

              <div className="progress mb-3" style={{ height: '12px' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${student.progress}%` }}
                  aria-valuenow={student.progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>

              <p className="text-muted mb-0">
                Your project progress will appear here once a project is assigned.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="mb-3">Next Steps</h5>

          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <span className="badge bg-warning me-2">1</span>
              Wait for application review.
            </li>

            <li className="list-group-item">
              <span className="badge bg-secondary me-2">2</span>
              Check your project and mentor assignment.
            </li>

            <li className="list-group-item">
              <span className="badge bg-secondary me-2">3</span>
              Submit regular project progress updates.
            </li>

            <li className="list-group-item">
              <span className="badge bg-secondary me-2">4</span>
              Complete your internship and receive your certificate.
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
