
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    student_number: '',
    course: '',
    institution: '',
    phone: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/students/me')
      .then((res) => {
        if (res.data) {
          setProfile({
            name: res.data.name || '',
            student_number: res.data.student_number || '',
            course: res.data.course || '',
            institution: res.data.institution || '',
            phone: res.data.phone || '',
          })
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')

    try {
      await api.patch('/students/me', profile)
      setMessage('Profile updated successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Loading profile...</p>

  return (
    <div>
      <h2>My Profile</h2>
      <p>View and update your personal and academic details.</p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="card p-4">
        {[
          ['name', 'Full Name'],
          ['student_number', 'Student Number'],
          ['course', 'Department / Course'],
          ['institution', 'Institution'],
          ['phone', 'Phone Number'],
        ].map(([name, label]) => (
          <div className="mb-3" key={name}>
            <label className="form-label">{label}</label>
            <input
              className="form-control"
              name={name}
              value={profile[name]}
              onChange={handleChange}
              required={name !== 'phone'}
            />
          </div>
        ))}

        <button className="btn-sage" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}

export default Profile
