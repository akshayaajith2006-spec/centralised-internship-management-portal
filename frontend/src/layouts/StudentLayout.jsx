
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'

function StudentLayout() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />

      <div className="d-flex flex-grow-1">
        <Sidebar role="student" />

        <main className="flex-grow-1 p-4 dashboard-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default StudentLayout
