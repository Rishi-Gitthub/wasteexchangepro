export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

async function request(path, options) {
  const response = await fetch(`${apiBaseUrl}${path}`, options)
  if (!response.ok) throw new Error(`Marketplace request failed (${response.status})`)
  return response.json()
}

export function fetchListings() {
  return request('/api/listings')
}

export function fetchKnnMatches(requirements) {
  return request('/api/intelligence/matchmaking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requirements),
  })
}
