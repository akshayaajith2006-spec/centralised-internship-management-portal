import { useState } from 'react'

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      student: 'Arun Kumar',
      milestone: 'Frontend Development',
      progress: 60,
      feedback: '',
      status: 'Pending',
    },
    {
      id: 2,
      student: 'Anjali S',
      milestone: 'Database Design',
      progress: 40,
      feedback: '',
      status: 'Pending',
    },
  ])

  function updateReview(id, field, value) {
    setReviews(reviews.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  function submitReview(id) {
    setReviews(reviews.map(item =>
      item.id === id
        ? { ...item, status: 'Reviewed' }
        : item
    ))
  }

  return (
    <div>
      <h2 className="mb-4">Student Progress Reviews</h2>

      {reviews.map(item => (
        <div className="card shadow-sm p-4 mb-3" key={item.id}>
          <h5>{item.student}</h5>

          <p className="mb-1">
            <strong>Milestone:</strong> {item.milestone}
          </p>

          <p>
            <strong>Progress:</strong> {item.progress}%
          </p>

          <label className="form-label">Mentor Feedback</label>

          <textarea
            className="form-control mb-3"
            rows="3"
            value={item.feedback}
            onChange={e =>
              updateReview(item.id, 'feedback', e.target.value)
            }
            placeholder="Enter your feedback"
          />

          <div className="d-flex justify-content-between align-items-center">
            <span className={`badge ${
              item.status === 'Reviewed' ? 'bg-success' : 'bg-warning text-dark'
            }`}>
              {item.status}
            </span>

            <button
              className="btn btn-primary"
              disabled={!item.feedback.trim() || item.status === 'Reviewed'}
              onClick={() => submitReview(item.id)}
            >
              Submit Review
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Reviews