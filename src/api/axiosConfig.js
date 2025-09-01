// ----------------------------------------------------------------------
// FILE: src/api/axiosConfig.js
// DESC: Configuration for API requests with bearer token authentication
// ----------------------------------------------------------------------
import axios from 'axios';

// Helper functions for token management
export const getToken = () => localStorage.getItem('auth_token');
export const setToken = (token) => localStorage.setItem('auth_token', token);
export const removeToken = () => localStorage.removeItem('auth_token');

const api = axios.create({
  baseURL: 'https://crm.ozeeweb.com.au/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  }
});

// Request interceptor to add the auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 422) {
      return Promise.reject(error.response.data);
    }
    return Promise.reject(error);
  }
);

export default api;