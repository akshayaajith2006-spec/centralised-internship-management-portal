
import { Link } from 'react-router-dom'

function Navbar() {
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
        <Link to="/login" className="navbar-login">
          Login
        </Link>

        <Link to="/register" className="navbar-register">
          Register
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
