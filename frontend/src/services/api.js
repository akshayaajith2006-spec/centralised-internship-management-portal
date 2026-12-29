
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const ERROR_MESSAGES = {
  NOT_LOGGED_IN: 'Please log in again.',
  FORBIDDEN: 'You do not have permission to do this.',
  SERVER_ERROR: 'Something went wrong. Please try again.',
  INVALID_INPUT: 'Please check the details you entered.',
  NOT_FOUND: 'We could not find that item.',
  NOT_PENDING: 'This item has already been handled.',
  NOT_STARTED: 'The project has not started yet, so it cannot be completed.',
  NOT_ELIGIBLE: 'This cannot be done yet. Check that all the requirements are met.',
  NOT_COMPLETED: 'The project must be completed before a certificate can be issued.',
  ALREADY_COMPLETED: 'This project is already completed.',
  ALREADY_ISSUED: 'A certificate has already been issued.',
  ALREADY_ASSIGNED: 'This student is already assigned to a project.',
  ALREADY_APPLIED: 'You have already applied.',
  PROJECT_FULL: 'This project has no places left.',
  PROFILE_REQUIRED: 'Please complete your profile first.',
  STUDENT_NUMBER_TAKEN: 'That student number is already in use.',
  CANNOT_CHANGE_SELF: 'You cannot change your own account.',
  NOT_ACTIVE: 'This certificate is not active.',
  REVOKED: 'This certificate has been revoked.',
  INVALID_CERTIFICATE: 'This certificate is not valid.',
  PDF_ONLY: 'Please upload a PDF file.',
  BAD_UPLOAD: 'Upload failed. Use one PDF file of 2 MB or less.',
  BAD_ORIGIN: 'This request was blocked.',
}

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
      ERROR_MESSAGES[data.error?.code] ||
      data.error?.code ||
      (response.status === 429 && 'Too many attempts. Please wait a while and try again.') ||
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
