import { apiBaseUrl } from './marketplaceApi.js'

function accessToken() {
  return localStorage.getItem('wastexchange_access_token')
}

async function authenticatedRequest(path, options = {}) {
  const token = accessToken()
  if (!token) throw new Error('Sign in as the required account role to continue.')
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...options.headers },
  })
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    throw new Error(payload.detail ?? `Request failed (${response.status})`)
  }
  return response.json()
}

export function createListing(payload) {
  return authenticatedRequest('/api/listings', { method: 'POST', body: JSON.stringify(payload) })
}

export function createEscrowOrder(listingId) {
  return authenticatedRequest(`/api/orders/checkout/${listingId}`, { method: 'POST' })
}

export async function fetchSurplusForecast(payload) {
  const response = await fetch(`${apiBaseUrl}/api/intelligence/surplus-forecast`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
  })
  if (!response.ok) throw new Error('Forecast service unavailable')
  return response.json()
}
