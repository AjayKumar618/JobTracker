const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })
  const data = await response.json()

  if (!response.ok) {
    const error = new Error(data.message || response.statusText)
    error.status = response.status
    throw error
  }

  return data
}

export function getApplications({ status, company } = {}) {
  const params = new URLSearchParams()
  if (status) params.set('status', status)
  if (company) params.set('company', company)
  const query = params.toString()

  return request(`/applications${query ? `?${query}` : ''}`)
}

export function getApplication(id) {
  return request(`/applications/${encodeURIComponent(id)}`)
}

export function getStats() {
  return request('/applications/stats')
}

export function createApplication(data) {
  return request('/applications', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateApplication(id, data) {
  return request(`/applications/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteApplication(id) {
  return request(`/applications/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
