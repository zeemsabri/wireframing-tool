// ----------------------------------------------------------------------
// FILE: src/api/authApi.js
// DESC: Authentication API functions with token-based authentication
// ----------------------------------------------------------------------
import api, { setToken, removeToken } from './axiosConfig';

// Login function that handles the new response format and stores the token
export const login = async (credentials) => {
  const response = await api.post('/token', credentials);
  
  // Store the token in localStorage
  if (response.data && response.data.token) {
    setToken(response.data.token);
  }
  
  return response;
};

// Logout function that removes the token
export const logout = async () => {
  try {
    await api.post('/logout-token');
  } finally {
    // Always remove the token, even if the API call fails
    removeToken();
  }
};

// Get user data
export const getUser = async () => {
  return api.get('/user');
};

// Validate email and password and return token
export const storeapp = async (credentials) => {
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!credentials.email || !emailRegex.test(credentials.email)) {
    throw new Error('Please provide a valid email address');
  }
  
  // Validate password (minimum 8 characters)
  if (!credentials.password || credentials.password.length < 8) {
    throw new Error('Password must be at least 8 characters long');
  }
  
  // Send request to backend
  const response = await api.post('/storeapp', credentials);
  
  // Return the token from the response
  return response.data;
};