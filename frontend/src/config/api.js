// API Configuration
// Environment variables must be set in .env files:
// - REACT_APP_API_URL (development: http://localhost:8080)
// - REACT_APP_API_URL (production: https://api.yourdomain.com)

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export const API_CONFIG = {
  baseUrl: API_BASE_URL,
  
  endpoints: {
    clientes: {
      create: '/api/clientes',
      list: '/api/clientes',
      getById: (id) => `/api/clientes/${id}`,
      update: (id) => `/api/clientes/${id}`,
      delete: (id) => `/api/clientes/${id}`
    }
  },
  
  getFullUrl(path) {
    return `${API_BASE_URL}${path}`;
  }
};
