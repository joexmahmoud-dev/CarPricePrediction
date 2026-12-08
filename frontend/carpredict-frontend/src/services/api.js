import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 90000,
  headers: { 'Content-Type': 'application/json' },
})

export async function predictCar(payload) {
  const { data } = await api.post('/predict', payload)
  return data
}

export function getApiError(error) {
  if (error.response?.data?.detail) {
    const detail = error.response.data.detail
    return typeof detail === 'string' ? detail : 'The server rejected the submitted data.'
  }
  if (error.code === 'ECONNABORTED') return 'The request took too long. Please try again.'
  if (!error.response) return 'Could not connect to the API. Make sure FastAPI is running on port 8000.'
  return `Request failed (${error.response.status}). Please try again.`
}
