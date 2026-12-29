
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import StudentLayout from './layouts/StudentLayout'
import MentorLayout from './layouts/MentorLayout'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import AdminDashboard from './pages/admin/AdminDashboard'
import Applications from './pages/admin/Applications'
import Profile from './pages/student/Profile'
import Projects from './pages/admin/Projects'
import Assignments from './pages/admin/Assignments'
import Students from './pages/admin/students'
import Mentors from './pages/admin/Mentors'
import Certificates from './pages/admin/Certificates'

import StudentDashboard from './pages/student/StudentDashboard'
import Application from './pages/student/Application'
import Project from './pages/student/Project'
import Progress from './pages/student/Progress'
import Certificate from './pages/student/Certificate'
import Documents from './pages/student/Documents'
import StaffDocuments from './pages/shared/StaffDocuments'

import MentorDashboard from './pages/mentor/MentorDashboard'
import Reviews from './pages/mentor/Reviews'
import MentorStudents from './pages/mentor/Students'
import MentorProjects from './pages/mentor/Projects'

import ProtectedRoute from './components/ProtectedRoute'


function Home() {
  return (
    <div className="nextern-home">

      {/* Hero Section */}
      <section className="nextern-hero">
        <div className="hero-content">
          <span className="hero-label">YOUR CAREER JOURNEY STARTS HERE</span>

          <h1>
            Welcome to <span>NEXTERN</span>
          </h1>

          <div className="hero-divider"></div>

          <p>
            A centralized platform to manage internships,
            projects and student progress.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="btn-sage">
              Get Started
            </Link>

            <Link to="/login" className="btn-outline-sage">
              Explore Portal
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-decoration">
            <span className="decoration-circle"></span>
            <span className="decoration-leaf">✦</span>
            <div className="hero-message">
              <span>Learn.</span>
              <span>Explore.</span>
              <strong>Evolve.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="nextern-features" id="features">
        <div className="section-heading">
          <span>WHAT YOU CAN DO</span>
          <h2>Everything in one place</h2>
          <p>Manage your internship journey with ease.</p>
        </div>

        <div className="feature-grid">

          <div className="feature-card sage-card">
            <div className="feature-icon">▣</div>
            <h3>Discover Opportunities</h3>
            <p>Find and apply for relevant internship opportunities.</p>
          </div>

          <div className="feature-card pink-card">
            <div className="feature-icon">◇</div>
            <h3>Manage Projects</h3>
            <p>Work on assigned projects and submit your updates.</p>
          </div>

          <div className="feature-card sage-card">
            <div className="feature-icon">▥</div>
            <h3>Track Progress</h3>
            <p>Monitor your internship and project progress.</p>
          </div>

          <div className="feature-card pink-card">
            <div className="feature-icon">☆</div>
            <h3>Earn Certificates</h3>
            <p>Access your certificates after successful completion.</p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="nextern-about" id="about">
        <div>
          <span className="about-label">ABOUT NEXTERN</span>
          <h2>Your journey. Your skills. Your next opportunity.</h2>
        </div>

        <p>
          NEXTERN brings students, mentors and administrators
          together through one organized internship management
          platform.
        </p>
      </section>

      {/* Call to Action */}
      <section className="nextern-cta">
        <h2>Ready to begin your journey?</h2>
        <p>Take the next step towards building your future.</p>
        <Link to="/register" className="btn-sage">
          Join NEXTERN
        </Link>
      </section>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute allowedRoles={['admin', 'coordinator']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="applications" element={<Applications />} />
            <Route path="projects" element={<Projects />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="students" element={<Students />} />
            <Route path="mentors" element={<Mentors />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="documents" element={<StaffDocuments />} />{/* staff */}
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="application" element={<Application />} />
            <Route path="project" element={<Project />} />
            <Route path="progress" element={<Progress />} />
            <Route path="certificate" element={<Certificate />} />
            <Route path="profile" element={<Profile />} />
            <Route path="documents" element={<Documents />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['mentor']} />}>
          <Route path="/mentor" element={<MentorLayout />}>
            <Route path="dashboard" element={<MentorDashboard />} />
            <Route path="students" element={<MentorStudents />} />
            <Route path="projects" element={<MentorProjects />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="documents" element={<StaffDocuments />} />{/* mentor */}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
