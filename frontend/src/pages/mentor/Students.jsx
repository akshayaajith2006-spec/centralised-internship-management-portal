
function Projects() {
  const projects = [
    {
      id: 1,
      name: 'Web Development',
      student: 'Arun Kumar',
      duration: '30 Days',
      status: 'Ongoing',
    },
    {
      id: 2,
      name: 'Cyber Security',
      student: 'Anjali S',
      duration: '45 Days',
      status: 'Ongoing',
    },
    {
      id: 3,
      name: 'Data Science',
      student: 'Rahul P',
      duration: '30 Days',
      status: 'Ongoing',
    },
  ]

  return (
    <div>
      <h2 className="mb-4">My Projects</h2>

      <div className="row g-3">
        {projects.map((project) => (
          <div className="col-md-6 col-lg-4" key={project.id}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="text-primary">{project.name}</h5>

                <p className="mb-2">
                  <strong>Student:</strong> {project.student}
                </p>

                <p className="mb-2">
                  <strong>Duration:</strong> {project.duration}
                </p>

                <span className="badge bg-success">
                  {project.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects