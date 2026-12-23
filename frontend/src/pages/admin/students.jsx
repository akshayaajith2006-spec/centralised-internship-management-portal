function Students() {
  const students = [
    {
      id: 1,
      name: 'Arun Kumar',
      email: 'arun@gmail.com',
      department: 'Computer Science',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Anjali S',
      email: 'anjali@gmail.com',
      department: 'Computer Science',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Rahul P',
      email: 'rahul@gmail.com',
      department: 'Electronics',
      status: 'Active',
    },
  ]

  return (
    <div>
      <h2 className="mb-4">Student Management</h2>

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Registered Students</h5>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>
                    <span className="badge bg-success">
                      {student.status}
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

export default Students