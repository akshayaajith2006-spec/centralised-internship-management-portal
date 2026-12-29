
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import {
  FaUser,
  FaBell,
  FaHome,
  FaFileAlt,
  FaFilePdf,
  FaProjectDiagram,
  FaTasks,
  FaUsers,
  FaChalkboardTeacher,
  FaCertificate,
  FaClipboardCheck,
} from 'react-icons/fa'

function Sidebar({ role }) {
  const { user } = useAuth()
  const isCoordinator = user?.role === 'coordinator'

  const menus = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: <FaHome /> },
      { name: 'Applications', path: '/admin/applications', icon: <FaFileAlt /> },
      { name: 'Projects', path: '/admin/projects', icon: <FaProjectDiagram /> },
      { name: 'Assignments', path: '/admin/assignments', icon: <FaTasks /> },
      { name: 'Students', path: '/admin/students', icon: <FaUsers /> },
      { name: 'Mentors', path: '/admin/mentors', icon: <FaChalkboardTeacher /> },
      { name: 'Certificates', path: '/admin/certificates', icon: <FaCertificate /> },
      { name: 'Documents', path: '/admin/documents', icon: <FaFilePdf /> },
    ],

    student: [
      { name: 'Dashboard', path: '/student/dashboard', icon: <FaHome /> },
      { name: 'Profile', path: '/student/profile', icon: <FaUser /> },
      { name: 'Application', path: '/student/application', icon: <FaFileAlt /> },
      { name: 'Documents', path: '/student/documents', icon: <FaFilePdf /> },
      { name: 'Project', path: '/student/project', icon: <FaProjectDiagram /> },
      { name: 'Progress', path: '/student/progress', icon: <FaTasks /> },
      { name: 'Certificate', path: '/student/certificate', icon: <FaCertificate /> },
      { name: 'Notifications', path: '/student/notifications', icon: <FaBell /> },
    ],

    mentor: [
      { name: 'Dashboard', path: '/mentor/dashboard', icon: <FaHome /> },
      { name: 'Students', path: '/mentor/students', icon: <FaUsers /> },
      { name: 'Projects', path: '/mentor/projects', icon: <FaProjectDiagram /> },
      { name: 'Reviews', path: '/mentor/reviews', icon: <FaClipboardCheck /> },
      { name: 'Documents', path: '/mentor/documents', icon: <FaFilePdf /> },
    ],
  }

  const shownRole = isCoordinator ? 'coordinator' : role
  const roleName = shownRole
    ? shownRole.charAt(0).toUpperCase() + shownRole.slice(1)
    : 'User'

  // the Students page lists user accounts, which only an admin may see
  const items = (menus[role] || []).filter(
    (item) => !(isCoordinator && item.path === '/admin/students')
  )

  return (
    <aside className="nextern-sidebar">
      <div className="sidebar-heading">
        <span className="sidebar-menu-label">WORKSPACE</span>
        <h5>{roleName} Menu</h5>
      </div>

      <div className="sidebar-links">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `nextern-sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <span>NEXTERN Portal</span>
      </div>
    </aside>
  )
}

export default Sidebar
