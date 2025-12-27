import axios from 'axios'
import { API_BASE_URL } from './config'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const authService = {
  login: async (email, password) => {
    // Mock API call - replace with actual endpoint
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          resolve({
            token: 'mock-jwt-token-' + Date.now(),
            user: {
              id: 1,
              name: 'John Doe',
              email: email,
              role: 'admin',
              company: 'Acme Corp',
            },
          })
        } else {
          reject({ response: { data: { message: 'Invalid credentials' } } })
        }
      }, 1000)
    })
  },

  signup: async (companyName, userName, email, password, role) => {
    // Mock API call - replace with actual endpoint
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (companyName && userName && email && password && role) {
          resolve({
            token: 'mock-jwt-token-' + Date.now(),
            user: {
              id: Date.now(),
              name: userName,
              email: email,
              role: role,
              company: companyName,
            },
          })
        } else {
          reject({ response: { data: { message: 'Missing required fields' } } })
        }
      }, 1000)
    })
  },

  forgotPassword: async (email) => {
    // Mock API call - replace with actual endpoint
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: 'Password reset email sent' })
      }, 1000)
    })
  },
}

export default api

