
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import StudentLayout from './layouts/StudentLayout'
import MentorLayout from './layouts/MentorLayout'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import AdminDashboard from './pages/admin/AdminDashboard'
import Applications from './pages/admin/Applications'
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

import MentorDashboard from './pages/mentor/MentorDashboard'
import Reviews from './pages/mentor/Reviews'
import MentorStudents from './pages/mentor/Students'
import MentorProjects from './pages/mentor/Projects'

import ProtectedRoute from './components/ProtectedRoute'

function Home() {
  return (
    <div className="text-center mt-5">
      <h2 className="text-primary">Welcome!</h2>
      <p className="lead">Centralised Internship Management Portal</p>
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

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="applications" element={<Applications />} />
            <Route path="projects" element={<Projects />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="students" element={<Students />} />
            <Route path="mentors" element={<Mentors />} />
            <Route path="certificates" element={<Certificates />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="application" element={<Application />} />
            <Route path="project" element={<Project />} />
            <Route path="progress" element={<Progress />} />
            <Route path="certificate" element={<Certificate />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['mentor']} />}>
          <Route path="/mentor" element={<MentorLayout />}>
            <Route path="dashboard" element={<MentorDashboard />} />
            <Route path="students" element={<MentorStudents />} />
            <Route path="projects" element={<MentorProjects />} />
            <Route path="reviews" element={<Reviews />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
