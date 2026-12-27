
const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function apiRequest(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData

  const headers = {
    ...options.headers,
  }

  if (!isFormData) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include',
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      data.error?.message ||
      data.error?.code ||
      'Request failed'
    )
  }

  return data
}

const prepareBody = (body) =>
  body instanceof FormData ? body : JSON.stringify(body)

export const api = {
  get: (endpoint) => apiRequest(endpoint),

  post: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'POST',
      body: prepareBody(body),
    }),

  put: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'PUT',
      body: prepareBody(body),
    }),

  patch: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'PATCH',
      body: prepareBody(body),
    }),

  delete: (endpoint) =>
    apiRequest(endpoint, { method: 'DELETE' }),
}
