
function StudentDashboard() {
  return (
    <div>
      <h2 className="mb-4">Student Dashboard</h2>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Application Status</h6>
            <h4 className="text-warning">Pending</h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Assigned Project</h6>
            <h4>Not Assigned</h4>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Certificate Status</h6>
            <h4>Not Available</h4>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
