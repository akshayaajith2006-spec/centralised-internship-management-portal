
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />

      <main className="container-fluid flex-grow-1 p-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout