
function AdminDashboard() {
  const stats = [
    {
      title: 'Total Applications',
      value: 120,
      color: 'primary',
      icon: '📋',
    },
    {
      title: 'Pending Applications',
      value: 35,
      color: 'warning',
      icon: '⏳',
    },
    {
      title: 'Approved Applications',
      value: 65,
      color: 'success',
      icon: '✓',
    },
    {
      title: 'Rejected Applications',
      value: 20,
      color: 'danger',
      icon: '✕',
    },
  ]

  const activities = [
    {
      name: 'New internship application received',
      time: 'Recently',
      status: 'New',
      color: 'primary',
    },
    {
      name: 'Application approved',
      time: 'Recently',
      status: 'Approved',
      color: 'success',
    },
    {
      name: 'Mentor assignment completed',
      time: 'Recently',
      status: 'Completed',
      color: 'info',
    },
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="text-muted mb-0">
            Overview of Internship Management Portal
          </p>
        </div>
        <span className="badge bg-primary p-2">
          Administrator
        </span>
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

      {/* Application Summary */}
      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-4">Application Status Overview</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Approved</span>
                <strong>65</strong>
              </div>
              <div className="progress mb-3" style={{ height: '10px' }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: '54.17%' }}
                />
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Pending</span>
                <strong>35</strong>
              </div>
              <div className="progress mb-3" style={{ height: '10px' }}>
                <div
                  className="progress-bar bg-warning"
                  style={{ width: '29.17%' }}
                />
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Rejected</span>
                <strong>20</strong>
              </div>
              <div className="progress" style={{ height: '10px' }}>
                <div
                  className="progress-bar bg-danger"
                  style={{ width: '16.66%' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="mb-3">Quick Summary</h5>

              <div className="d-flex justify-content-between border-bottom py-3">
                <span>Total Applications</span>
                <strong>120</strong>
              </div>

              <div className="d-flex justify-content-between border-bottom py-3">
                <span>Processed Applications</span>
                <strong>85</strong>
              </div>

              <div className="d-flex justify-content-between py-3">
                <span>Awaiting Review</span>
                <strong>35</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="mb-3">Recent Activity</h5>

          {activities.map((activity, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center border-bottom py-3 flex-wrap gap-2"
            >
              <div>
                <h6 className="mb-1">{activity.name}</h6>
                <small className="text-muted">{activity.time}</small>
              </div>

              <span className={`badge bg-${activity.color}`}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
