
import { NavLink } from 'react-router-dom'
import {
  FaHome,
  FaFileAlt,
  FaProjectDiagram,
  FaTasks,
  FaUsers,
  FaChalkboardTeacher,
  FaCertificate,
  FaClipboardCheck,
} from 'react-icons/fa'

function Sidebar({ role }) {
  const menus = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: <FaHome /> },
      { name: 'Applications', path: '/admin/applications', icon: <FaFileAlt /> },
      { name: 'Projects', path: '/admin/projects', icon: <FaProjectDiagram /> },
      { name: 'Assignments', path: '/admin/assignments', icon: <FaTasks /> },
      { name: 'Students', path: '/admin/students', icon: <FaUsers /> },
      { name: 'Mentors', path: '/admin/mentors', icon: <FaChalkboardTeacher /> },
      { name: 'Certificates', path: '/admin/certificates', icon: <FaCertificate /> },
    ],

    student: [
      { name: 'Dashboard', path: '/student/dashboard', icon: <FaHome /> },
      { name: 'Application', path: '/student/application', icon: <FaFileAlt /> },
      { name: 'Project', path: '/student/project', icon: <FaProjectDiagram /> },
      { name: 'Progress', path: '/student/progress', icon: <FaTasks /> },
      { name: 'Certificate', path: '/student/certificate', icon: <FaCertificate /> },
    ],

    mentor: [
      { name: 'Dashboard', path: '/mentor/dashboard', icon: <FaHome /> },
      { name: 'Students', path: '/mentor/students', icon: <FaUsers /> },
      { name: 'Projects', path: '/mentor/projects', icon: <FaProjectDiagram /> },
      { name: 'Reviews', path: '/mentor/reviews', icon: <FaClipboardCheck /> },
    ],
  }

  return (
    <aside className="sidebar p-3">
      <h5 className="text-white mb-4">Menu</h5>

      {menus[role]?.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `d-flex align-items-center gap-2 text-white p-3 mb-2 rounded ${
              isActive ? 'bg-primary' : 'text-decoration-none'
            }`
          }
        >
          {item.icon}
          <span>{item.name}</span>
        </NavLink>
      ))}
    </aside>
  )
}

export default Sidebar
