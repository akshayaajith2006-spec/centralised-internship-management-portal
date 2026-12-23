
function AdminDashboard() {
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-3">
        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Total Applications</h6>
            <h3>120</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Pending Applications</h6>
            <h3>35</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Approved Applications</h6>
            <h3>65</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Rejected Applications</h6>
            <h3>20</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
