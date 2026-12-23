
import { useState } from 'react'

function Assignments() {
  const [assignments, setAssignments] = useState([])
  const [student, setStudent] = useState('')
  const [project, setProject] = useState('')
  const [mentor, setMentor] = useState('')
  const [message, setMessage] = useState('')

  function handleAssign(e) {
    e.preventDefault()

    setAssignments([
      ...assignments,
      {
        id: Date.now(),
        student,
        project,
        mentor,
      },
    ])

    setStudent('')
    setProject('')
    setMentor('')
    setMessage('Student assigned successfully!')

  }

  return (
    <div>
      <h2 className="mb-4">Student & Mentor Assignment</h2>

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      <div className="card shadow-sm p-4 mb-4">
        <h5>Assign Student to Project</h5>

        <form onSubmit={handleAssign}>
          <div className="mb-3">
            <label className="form-label">Student Name</label>
            <input
              className="form-control"
              value={student}
              onChange={e => setStudent(e.target.value)}
              placeholder="Enter student name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Select Project</label>
            <select
              className="form-select"
              value={project}
              onChange={e => setProject(e.target.value)}
              required
            >
              <option value="">Choose project</option>
              <option>Web Development</option>
              <option>Cyber Security</option>
              <option>Data Science</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Assign Mentor</label>
            <select
              className="form-select"
              value={mentor}
              onChange={e => setMentor(e.target.value)}
              required
            >
              <option value="">Choose mentor</option>
              <option>Anu Thomas</option>
              <option>Rahul Menon</option>
              <option>Meera Joseph</option>
            </select>
          </div>

          <button className="btn btn-primary">
            Assign Project
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-3">
        <h5>Assignment Records</h5>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Student</th>
                <th>Project</th>
                <th>Mentor</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map(item => (
                <tr key={item.id}>
                  <td>{item.student}</td>
                  <td>{item.project}</td>
                  <td>{item.mentor}</td>
                </tr>
              ))}

              {assignments.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No assignments yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Assignments
