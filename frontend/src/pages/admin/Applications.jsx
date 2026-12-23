
import { useState } from 'react'

function Applications() {
  const [applications, setApplications] = useState([
    { id: 1, name: 'Arun Kumar', email: 'arun@gmail.com', department: 'Computer Science', status: 'Pending' },
    { id: 2, name: 'Anjali S', email: 'anjali@gmail.com', department: 'Electronics', status: 'Pending' },
    { id: 3, name: 'Rahul P', email: 'rahul@gmail.com', department: 'Computer Science', status: 'Approved' },
    { id: 4, name: 'Meera K', email: 'meera@gmail.com', department: 'Mechanical', status: 'Rejected' },
  ])

  function updateStatus(id, status) {
    setApplications(previous =>
      previous.map(app =>
        app.id === id ? { ...app, status } : app
      )
    )
  }

  return (
    <div>
      <h2 className="mb-4">Application Management</h2>

      <div className="row g-3 mb-4">
        {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
          <div className="col-6 col-md-3" key={status}>
            <div className="card shadow-sm p-3">
              <h6>{status} Applications</h6>
              <h3>
                {status === 'All'
                  ? applications.length
                  : applications.filter(a => a.status === status).length}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Student Applications</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.map(app => (
                  <tr key={app.id}>
                    <td>{app.name}</td>
                    <td>{app.email}</td>
                    <td>{app.department}</td>
                    <td>
                      <span className={`badge ${
                        app.status === 'Approved'
                          ? 'bg-success'
                          : app.status === 'Rejected'
                          ? 'bg-danger'
                          : 'bg-warning text-dark'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      {app.status === 'Pending' && (
                        <>
                          <button
                            className="btn btn-sm btn-success me-2"
                            onClick={() => updateStatus(app.id, 'Approved')}
                          >
                            Approve
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => updateStatus(app.id, 'Rejected')}
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Applications
