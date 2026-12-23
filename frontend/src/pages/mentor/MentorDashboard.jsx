
function MentorDashboard() {
  return (
    <div>
      <h2 className="mb-4">Mentor Dashboard</h2>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Assigned Students</h6>
            <h3>0</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Pending Reviews</h6>
            <h3>0</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h6>Completed Projects</h6>
            <h3>0</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MentorDashboard
