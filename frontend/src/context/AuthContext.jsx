
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Temporary frontend demo login
  const login = async (credentials) => {
    setLoading(true)

    try {
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required.')
      }

      const demoUser = {
        email: credentials.email,
        name: credentials.email.split('@')[0],
        role: credentials.role || 'student',
      }

      setUser(demoUser)

      return { user: demoUser }
    } finally {
      setLoading(false)
    }
  }

  // Temporary demo registration
  const register = async (userData) => {
    return {
      message: 'Demo registration completed.',
      user: userData,
    }
  }

  // Logout
  const logout = async () => {
    setUser(null)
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
