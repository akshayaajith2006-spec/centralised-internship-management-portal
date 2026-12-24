
import { useState } from 'react'

function Progress() {
  const [progress, setProgress] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [percentage, setPercentage] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (title.trim().length < 3) {
      setError('Milestone title must contain at least 3 characters.')
      return
    }

    if (description.trim().length < 20) {
      setError('Description must contain at least 20 characters.')
      return
    }

    const completion = Number(percentage)

    if (
      percentage === '' ||
      !Number.isInteger(completion) ||
      completion < 0 ||
      completion > 100
    ) {
      setError('Enter a valid completion percentage between 0 and 100.')
      return
    }

    setProgress((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        percentage: completion,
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

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Milestone Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                setError('')
              }}
              minLength={3}
              maxLength={100}
              placeholder="Enter milestone title"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="4"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                setError('')
              }}
              minLength={20}
              maxLength={500}
              placeholder="Describe your completed work"
              required
            />
            <small className="text-muted">
              {description.length}/500 characters
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Completion Percentage
            </label>
            <input
              type="number"
              className="form-control"
              min="0"
              max="100"
              step="1"
              value={percentage}
              onChange={(e) => {
                setPercentage(e.target.value)
                setError('')
              }}
              placeholder="Enter percentage (0–100)"
              required
            />
          </div>

          <button className="btn btn-primary" type="submit">
            Submit Progress
          </button>
        </form>
      </div>

      <div className="card shadow-sm p-3">
        <h5>My Progress Updates</h5>

        {progress.map((item) => (
          <div key={item.id} className="border rounded p-3 mb-3">
            <h6>{item.title}</h6>
            <p>{item.description}</p>
            <p>Completion: {item.percentage}%</p>

            <div className="progress mb-2">
              <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${item.percentage}%` }}
                aria-valuenow={item.percentage}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                {item.percentage}%
              </div>
            </div>

            <span className="badge bg-info">{item.status}</span>
          </div>
        ))}

        {progress.length === 0 && (
          <p className="text-muted">
            No progress updates submitted.
          </p>
        )}
      </div>
    </div>
  )
}

export default Progress
