
import { api } from './api'

export const authService = {
  login: async (credentials) => {
    return api.post('/auth/login', {
      email: credentials.email,
      password: credentials.password,
    })
  },

  register: async (userData) => {
    return api.post('/auth/register', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
    })
  },

  logout: async () => {
    return api.post('/auth/logout', {})
  },

  getCurrentUser: async () => {
    return api.get('/auth/me')
  },
}
