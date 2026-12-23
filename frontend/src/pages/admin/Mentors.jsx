import { useState } from 'react'

function Mentors() {
  const [mentors, setMentors] = useState([
    {
      id: 1,
      name: 'Anu Thomas',
      email: 'anu@gmail.com',
      department: 'Computer Science',
    },
    {
      id: 2,
      name: 'Rahul Menon',
      email: 'rahul@gmail.com',
      department: 'Cyber Security',
    },
  ])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')

  function addMentor(e) {
    e.preventDefault()

    setMentors([
      ...mentors,
      {
        id: Date.now(),
        name,
        email,
        department,
      },
    ])

    setName('')
    setEmail('')
    setDepartment('')
  }

  return (
    <div>
      <h2 className="mb-4">Mentor Management</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5>Add New Mentor</h5>

        <form onSubmit={addMentor}>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Mentor name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Department"
                value={department}
                onChange={e => setDepartment(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary mt-3">
            Add Mentor
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Registered Mentors</h5>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
              </tr>
            </thead>

            <tbody>
              {mentors.map(mentor => (
                <tr key={mentor.id}>
                  <td>{mentor.id}</td>
                  <td>{mentor.name}</td>
                  <td>{mentor.email}</td>
                  <td>{mentor.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Mentors