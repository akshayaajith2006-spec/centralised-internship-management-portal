
function MentorDashboard() {
  const stats = [
    {
      title: 'Assigned Students',
      value: 12,
      icon: '👨‍🎓',
      color: 'primary',
    },
    {
      title: 'Active Projects',
      value: 8,
      icon: '💻',
      color: 'info',
    },
    {
      title: 'Pending Reviews',
      value: 4,
      icon: '⏳',
      color: 'warning',
    },
    {
      title: 'Completed Projects',
      value: 5,
      icon: '✓',
      color: 'success',
    },
  ]

  const activities = [
    {
      student: 'Student A',
      activity: 'Submitted project progress update',
      status: 'Pending Review',
      color: 'warning',
    },
    {
      student: 'Student B',
      activity: 'Completed project milestone',
      status: 'Completed',
      color: 'success',
    },
    {
      student: 'Student C',
      activity: 'Submitted project documentation',
      status: 'Pending Review',
      color: 'warning',
    },
  ]

  return (
    <div>
      <div className="mb-4">
        <h2>Mentor Dashboard</h2>
        <p className="text-muted">
          Overview of your students and project activities.
        </p>
      </div>

      {/* Statistics */}
      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <div className="col-sm-6 col-xl-3" key={item.title}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-muted mb-2">{item.title}</p>
                    <h3 className="mb-0">{item.value}</h3>
                  </div>
                  <span className={`text-${item.color} fs-2`}>
                    {item.icon}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Overview */}
      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-3">Project Overview</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Completed Projects</span>
                <strong>5</strong>
              </div>
              <div className="progress mb-3" style={{ height: '10px' }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: '38.46%' }}
                />
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Active Projects</span>
                <strong>8</strong>
              </div>
              <div className="progress" style={{ height: '10px' }}>
                <div
                  className="progress-bar bg-primary"
                  style={{ width: '61.54%' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-3">Review Summary</h5>

              <div className="d-flex justify-content-between border-bottom py-3">
                <span>Pending Reviews</span>
                <strong className="text-warning">4</strong>
              </div>

              <div className="d-flex justify-content-between py-3">
                <span>Assigned Students</span>
                <strong>12</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="mb-3">Recent Student Activity</h5>

          {activities.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center border-bottom py-3 flex-wrap gap-2"
            >
              <div>
                <h6 className="mb-1">{item.student}</h6>
                <small className="text-muted">{item.activity}</small>
              </div>

              <span className={`badge bg-${item.color}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MentorDashboard
