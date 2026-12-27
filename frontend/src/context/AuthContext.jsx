
import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/authService'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore login session after refresh
  useEffect(() => {
    api.get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  // Backend login
  const login = async (credentials) => {
    setLoading(true)

    try {
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required.')
      }

      const response = await authService.login(credentials)

      if (!response.success || !response.data) {
        throw new Error('Login failed. Please try again.')
      }

      const authenticatedUser = {
        ...response.data,
        email: credentials.email,
      }

      setUser(authenticatedUser)

      return { user: authenticatedUser }
    } finally {
      setLoading(false)
    }
  }

  // Backend registration
  const register = async (userData) => {
    setLoading(true)

    try {
      return await authService.register({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      })
    } finally {
      setLoading(false)
    }
  }

  // Backend logout
  const logout = async () => {
    setLoading(true)

    try {
      await authService.logout()
    } finally {
      setUser(null)
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
