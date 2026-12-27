
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <nav className="nextern-dashboard-navbar">
      <div className="nextern-navbar-brand">
        <Link to="/">
          <span className="brand-leaf">✦</span>
          NEXTERN<span className="brand-dot">.</span>
        </Link>

        <span className="brand-subtitle">
          Internship Management Portal
        </span>
      </div>

      <div className="nextern-navbar-actions">
        {user ? (
          <>
            <span className="navbar-login">
              {user.name || user.email || user.role}
            </span>

            <button
              type="button"
              className="navbar-register"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-login">
              Login
            </Link>

            <Link to="/register" className="navbar-register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
