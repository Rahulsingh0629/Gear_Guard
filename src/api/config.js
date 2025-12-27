// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  FORGOT_PASSWORD: '/auth/forgot-password',
  
  // Dashboard
  DASHBOARD_STATS: '/dashboard/stats',
  
  // Maintenance Requests
  REQUESTS: '/maintenance/requests',
  REQUEST_BY_ID: (id) => `/maintenance/requests/${id}`,
  
  // Equipment
  EQUIPMENT: '/equipment',
  EQUIPMENT_BY_ID: (id) => `/equipment/${id}`,
  
  // Teams
  TEAMS: '/teams',
  TEAM_BY_ID: (id) => `/teams/${id}`,
  
  // Reports
  REPORTS: '/reports',
}

