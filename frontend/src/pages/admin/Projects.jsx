
import { useState } from 'react'

function Projects() {
  const [projects, setProjects] = useState([
    { id: 1, name: 'Web Development', duration: '30 Days', mentor: 'Anu Thomas', status: 'Active' },
    { id: 2, name: 'Cyber Security', duration: '45 Days', mentor: 'Rahul Menon', status: 'Active' },
  ])

  const [name, setName] = useState('')
  const [duration, setDuration] = useState('30 Days')
  const [mentor, setMentor] = useState('')

  function addProject(e) {
    e.preventDefault()

    if (!name.trim() || !mentor.trim()) return

    setProjects([
      ...projects,
      {
        id: Date.now(),
        name,
        duration,
        mentor,
        status: 'Active',
      },
    ])

    setName('')
    setMentor('')
  }

  return (
    <div>
      <h2 className="mb-4">Project Management</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5>Create New Project</h5>

        <form onSubmit={addProject}>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Project name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={duration}
                onChange={e => setDuration(e.target.value)}
              >
                <option>30 Days</option>
                <option>45 Days</option>
                <option>60 Days</option>
              </select>
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Mentor name"
                value={mentor}
                onChange={e => setMentor(e.target.value)}
                required
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                Add Project
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Available Projects</h5>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Project</th>
                <th>Duration</th>
                <th>Mentor</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {projects.map(project => (
                <tr key={project.id}>
                  <td>{project.name}</td>
                  <td>{project.duration}</td>
                  <td>{project.mentor}</td>
                  <td>
                    <span className="badge bg-success">
                      {project.status}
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

export default Projects
