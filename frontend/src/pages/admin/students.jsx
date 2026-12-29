
import { useEffect, useState } from 'react'
import { api } from '../../services/api'

const roles = ['student', 'mentor', 'coordinator', 'admin']

function Students() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadUsers = async () => {
    try {
      setError('')
      const response = await api.get('/admin/users')
      setUsers(response.data || [])
    } catch (err) {
      setError(err.message || 'Unable to load users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const updateUser = async (user, changes) => {
    try {
      setUpdatingId(user.id)
      setError('')
      setMessage('')

      await api.patch(`/admin/users/${user.id}`, {
        role: changes.role ?? user.role,
        is_active: changes.is_active ?? Boolean(user.is_active),
      })

      setMessage('User updated successfully.')
      await loadUsers()
    } catch (err) {
      setError(err.message || 'Unable to update user.')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div>
      <h2 className="mb-4">User Management</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow-sm border-0 p-3">
        <h5 className="mb-3">Registered Users</h5>

        {loading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-muted">No users registered yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name || '—'}</td>
                    <td>{user.email}</td>

                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={user.role}
                        disabled={updatingId === user.id}
                        onChange={e =>
                          updateUser(user, { role: e.target.value })
                        }
                      >
                        {roles.map(role => (
                          <option key={role} value={role}>
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <span className={`badge ${
                        user.is_active ? 'bg-success' : 'bg-secondary'
                      }`}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td>
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString('en-IN')
                        : '—'}
                    </td>

                    <td>
                      <button
                        className={`btn btn-sm ${
                          user.is_active ? 'btn-outline-danger' : 'btn-outline-success'
                        }`}
                        disabled={updatingId === user.id}
                        onClick={() =>
                          updateUser(user, {
                            is_active: !user.is_active,
                          })
                        }
                      >
                        {updatingId === user.id
                          ? 'Updating...'
                          : user.is_active
                          ? 'Deactivate'
                          : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Students
