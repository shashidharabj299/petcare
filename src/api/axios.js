import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('petcare_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function extractErrorMessage(error) {
  const data = error?.response?.data

  if (!data) return 'Something went wrong. Please check your connection and try again.'

  if (data.fields) {
    return Object.values(data.fields).join(' · ')
  }

  if (data.message) return data.message

  if (typeof data === 'string') return data

  return 'Something went wrong. Please try again.'
}

export default api