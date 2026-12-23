
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Layouts
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import StudentLayout from './layouts/StudentLayout'
import MentorLayout from './layouts/MentorLayout'

// Authentication
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import Applications from './pages/admin/Applications'
import Projects from './pages/admin/Projects'
import Assignments from './pages/admin/Assignments'
import Students from './pages/admin/students'
import Mentors from './pages/admin/Mentors'
import Certificates from './pages/admin/Certificates'

// Student pages
import StudentDashboard from './pages/student/StudentDashboard'
import Application from './pages/student/Application'
import Project from './pages/student/Project'
import Progress from './pages/student/Progress'
import Certificate from './pages/student/Certificate'

// Mentor pages
import MentorDashboard from './pages/mentor/MentorDashboard'
import Reviews from './pages/mentor/Reviews'
import MentorStudents from './pages/mentor/Students'
import MentorProjects from './pages/mentor/Projects'

function Home() {
  return (
    <div className="text-center mt-5">
      <h2 className="text-primary">Welcome!</h2>
      <p className="lead">
        Centralised Internship Management Portal
      </p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin / Coordinator */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="applications" element={<Applications />} />
          <Route path="projects" element={<Projects />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="students" element={<Students />} />
          <Route path="mentors" element={<Mentors />} />
          <Route path="certificates" element={<Certificates />} />
        </Route>

        {/* Student */}
        <Route path="/student" element={<StudentLayout />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="application" element={<Application />} />
          <Route path="project" element={<Project />} />
          <Route path="progress" element={<Progress />} />
          <Route path="certificate" element={<Certificate />} />
        </Route>

        {/* Mentor */}
        <Route path="/mentor" element={<MentorLayout />}>
          <Route path="dashboard" element={<MentorDashboard />} />
          <Route path="students" element={<MentorStudents />} />
          <Route path="projects" element={<MentorProjects />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
