function Project() {
  const project = {
    name: 'Centralised Internship Management Portal',
    domain: 'Web Development',
    mentor: 'Anu Thomas',
    duration: '30 Days',
    startDate: '01 January 2027',
    endDate: '30 January 2027',
    status: 'Active',
    progress: 60,
    description:
      'Develop a web-based portal to manage internship applications, project assignments, progress tracking and certificates.',
  }

  return (
    <div>
      <h2 className="mb-4">My Assigned Project</h2>

      <div className="card shadow-sm p-4 mb-4">
        <div className="d-flex justify-content-between flex-wrap">
          <div>
            <h4 className="text-primary">{project.name}</h4>
            <p className="text-muted">{project.domain}</p>
          </div>

          <span className="badge bg-success align-self-start">
            {project.status}
          </span>
        </div>

        <hr />

        <h5>Project Description</h5>
        <p>{project.description}</p>

        <div className="row g-3 mt-2">
          <div className="col-md-6">
            <div className="border rounded p-3">
              <small className="text-muted">Assigned Mentor</small>
              <h6 className="mt-2">{project.mentor}</h6>
            </div>
          </div>

          <div className="col-md-6">
            <div className="border rounded p-3">
              <small className="text-muted">Duration</small>
              <h6 className="mt-2">{project.duration}</h6>
            </div>
          </div>

          <div className="col-md-6">
            <div className="border rounded p-3">
              <small className="text-muted">Start Date</small>
              <h6 className="mt-2">{project.startDate}</h6>
            </div>
          </div>

          <div className="col-md-6">
            <div className="border rounded p-3">
              <small className="text-muted">End Date</small>
              <h6 className="mt-2">{project.endDate}</h6>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm p-4">
        <h5>Project Progress</h5>

        <div className="d-flex justify-content-between mt-3">
          <span>Overall Completion</span>
          <strong>{project.progress}%</strong>
        </div>

        <div className="progress mt-2" style={{ height: '12px' }}>
          <div
            className="progress-bar bg-success"
            style={{ width: `${project.progress}%` }}
          />
        </div>

        <p className="text-muted mt-3 mb-0">
          Contact your mentor for project-related guidance.
        </p>
      </div>
    </div>
  )
}

export default Project