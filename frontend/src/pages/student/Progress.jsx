import { useState } from 'react'

function Progress() {
  const [progress, setProgress] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [percentage, setPercentage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    setProgress([
      ...progress,
      {
        id: Date.now(),
        title,
        description,
        percentage,
        status: 'Submitted',
      },
    ])

    setTitle('')
    setDescription('')
    setPercentage('')
  }

  return (
    <div>
      <h2 className="mb-4">Project Progress</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5>Submit Progress Update</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Milestone Title</label>
            <input
              className="form-control"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="4"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Completion Percentage</label>
            <input
              type="number"
              className="form-control"
              min="0"
              max="100"
              value={percentage}
              onChange={e => setPercentage(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary">
            Submit Progress
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-3">
        <h5>My Progress Updates</h5>

        {progress.map(item => (
          <div key={item.id} className="border rounded p-3 mb-3">
            <h6>{item.title}</h6>
            <p>{item.description}</p>
            <p>Completion: {item.percentage}%</p>
            <span className="badge bg-info">{item.status}</span>
          </div>
        ))}

        {progress.length === 0 && (
          <p className="text-muted">No progress updates submitted.</p>
        )}
      </div>
    </div>
  )
}

export default Progress