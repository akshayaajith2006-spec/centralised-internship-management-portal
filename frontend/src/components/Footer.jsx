
function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <div className="container">
        <p className="mb-1">
          © {new Date().getFullYear()} Centralised Internship Management Portal
        </p>

        <small className="text-secondary">
          Developed for Internship Management and Monitoring
        </small>
      </div>
    </footer>
  )
}

export default Footer
