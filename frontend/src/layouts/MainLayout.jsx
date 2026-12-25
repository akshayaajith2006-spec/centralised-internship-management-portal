
import { Outlet, Link } from 'react-router-dom'

function MainLayout() {
  return (
    <>
      <nav className="nextern-navbar">
        <Link to="/" className="nextern-logo">
          NEXTERN<span>.</span>
        </Link>

        <div className="nextern-nav-links">
          <Link to="/">Home</Link>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nextern-nav-actions">
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/register" className="nav-register">Get Started</Link>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="nextern-footer">
        <div>
          <Link to="/" className="nextern-logo">
            NEXTERN<span>.</span>
          </Link>
          <p>Your journey. Your skills. Your next opportunity.</p>
        </div>

        <p>© 2026 NEXTERN. All rights reserved.</p>
      </footer>
    </>
  )
}

export default MainLayout
