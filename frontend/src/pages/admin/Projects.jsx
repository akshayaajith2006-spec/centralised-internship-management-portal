import { useEffect, useState } from 'react'
import { api } from '../../services/api'

const empty = { title: '', description: '', capacity: 1, start_date: '', end_date: '' }
const fields = [
  ['title', 'Project title', 'text'],
  ['description', 'Description', 'text'],
  ['capacity', 'Capacity', 'number'],
  ['start_date', 'Start date', 'date'],
  ['end_date', 'End date', 'date'],
]
const showDate = value => new Date(value).toLocaleDateString()

function Projects() {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const response = await api.get('/projects')
      setProjects(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load projects.')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const addProject = async e => {
    e.preventDefault()
    try {
      setError('')
      await api.post('/projects', { ...form, capacity: Number(form.capacity) })
      setForm(empty)
      await load()
    } catch (err) {
      setError(err.message || 'Unable to create project.')
    }
  }

  return (
    <div>
      <h2 className="mb-4">Project Management</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="card shadow-sm p-4 mb-4" onSubmit={addProject}>
        <h5>Create New Project</h5>
        <div className="row g-3">
          {fields.map(([key, label, type]) => (
            <div className="col-md-4" key={key}>
              <label className="form-label">{label}</label>
              <input
                className="form-control"
                type={type}
                min={type === 'number' ? 1 : undefined}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                required
              />
            </div>
          ))}
          <div className="col-md-4 d-flex align-items-end">
            <button className="btn btn-primary w-100">Add Project</button>
          </div>
        </div>
      </form>

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Available Projects</h5>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Project</th>
                <th>Description</th>
                <th>Capacity</th>
                <th>Dates</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{p.description}</td>
                  <td>{p.capacity}</td>
                  <td>{showDate(p.start_date)} to {showDate(p.end_date)}</td>
                  <td>{p.active ? 'Active' : 'Archived'}</td>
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