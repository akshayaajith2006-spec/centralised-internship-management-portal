
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../services/api'

function StudentDashboard() {
  const [student, setStudent] = useState(null)
  const [applications, setApplications] = useState([])
  const [assignments, setAssignments] = useState([])
  const [certificates, setCertificates] = useState([])
  const [progressUpdates, setProgressUpdates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadDashboard() {
      try {
        const results = await Promise.allSettled([
          api.get('/students/me'),
          api.get('/applications/me'),
          api.get('/assignments/me'),
          api.get('/certificates/me'),
        ])

        const [profile, applicationList, assignmentList, certificateList] =
          results

        if (profile.status === 'fulfilled') {
          setStudent(profile.value.data || null)
        }

        if (applicationList.status === 'fulfilled') {
          setApplications(applicationList.value.data || [])
        }

        if (assignmentList.status === 'fulfilled') {
          setAssignments(assignmentList.value.data || [])
        }

        if (certificateList.status === 'fulfilled') {
          setCertificates(certificateList.value.data || [])
        }

        if (results.every((result) => result.status === 'rejected')) {
          setError('Unable to load dashboard information.')
        }

        if (assignmentList.status === 'fulfilled') {
          const currentAssignment = (assignmentList.value.data || [])[0]

          if (currentAssignment) {
            try {
              const progress = await api.get(
                `/assignments/${currentAssignment.id}/progress`
              )
              setProgressUpdates(progress.data || [])
            } catch {
              setProgressUpdates([])
            }
          }
        }
      } catch {
        setError('Something went wrong while loading your dashboard.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (loading) {
    return <div className="container py-4">Loading dashboard...</div>
  }

  const assignment = assignments[0]
  const latestApplication = applications[0]
  const validCertificates = certificates.filter(
    (certificate) => !certificate.revoked_at
  )

  const applicationStatus = latestApplication?.status || 'Not Applied'
  const projectStatus = assignment?.title || 'Not Assigned'
  const certificateStatus =
    validCertificates.length > 0 ? 'Available' : 'Not Available'

  const stats = [
    {
      title: 'Application Status',
      value: applicationStatus,
      icon: '📋',
      color: 'warning',
      link: '/student/application',
    },
    {
      title: 'Assigned Project',
      value: projectStatus,
      icon: '💻',
      color: 'secondary',
      link: '/student/project',
    },
    {
      title: 'Certificate Status',
      value: certificateStatus,
      icon: '🏆',
      color: 'secondary',
      link: '/student/certificate',
    },
  ]

  const quickLinks = [
    {
      title: 'My Profile',
      description: 'View and update your details',
      link: '/student/profile',
      icon: '👤',
    },
    {
      title: 'My Application',
      description: 'Check your application status',
      link: '/student/application',
      icon: '📄',
    },
    {
      title: 'My Project',
      description: 'View your assigned project',
      link: '/student/project',
      icon: '💻',
    },
    {
      title: 'Submit Progress',
      description: 'Share your project updates',
      link: '/student/progress',
      icon: '📊',
    },
  ]

  return (
    <div>
      <div className="mb-4">
        <h2>Welcome back, {student?.name || 'Student'}!</h2>
        <p className="text-muted">
          Here's an overview of your internship journey.
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <div className="col-md-4" key={item.title}>
            <Link to={item.link} className="text-decoration-none">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted">{item.title}</h6>
                    <h5 className="text-dark mb-0">{item.value}</h5>
                  </div>
                  <span className="fs-2">{item.icon}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h5 className="mb-3">Internship Details</h5>

              <div className="border-bottom py-3">
                <small className="text-muted">Internship / Project</small>
                <h6>{assignment?.title || 'Not Assigned'}</h6>
              </div>

              <div className="border-bottom py-3">
                <small className="text-muted">Duration</small>
                <h6>
                  {assignment?.start_date && assignment?.end_date
                    ? `${assignment.start_date} to ${assignment.end_date}`
                    : 'Not Assigned'}
                </h6>
              </div>

              <div className="py-3">
                <small className="text-muted">Assigned Mentor</small>
                <h6>{assignment?.mentor_email || 'Not Assigned'}</h6>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h5 className="mb-4">Project Progress</h5>

              <h2 className="text-sage">
                {progressUpdates.length}
              </h2>

              <p className="text-muted">
                Progress updates submitted
              </p>

              <p className="text-muted small">
                {assignment
                  ? 'Your submitted updates and mentor feedback are available in the progress section.'
                  : 'Your progress will appear once a project is assigned.'}
              </p>

              <Link to="/student/progress" className="btn-sage">
                View Progress
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <h5 className="mb-3">Quick Access</h5>

          <div className="row g-3">
            {quickLinks.map((item) => (
              <div className="col-md-6" key={item.title}>
                <Link
                  to={item.link}
                  className="text-decoration-none text-reset"
                >
                  <div className="border rounded-3 p-3 h-100">
                    <div className="d-flex align-items-center gap-3">
                      <span className="fs-3">{item.icon}</span>
                      <div>
                        <h6 className="mb-1">{item.title}</h6>
                        <small className="text-muted">
                          {item.description}
                        </small>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
