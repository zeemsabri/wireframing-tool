# Storeapp Method Implementation

## Overview
This document describes the implementation of the `storeapp` method in the authentication API. The method validates email and password inputs and returns a token without using Inertia or Breeze.

## Implementation Details

### Location
The `storeapp` method has been added to `/src/api/authApi.js`.

### Functionality
The method performs the following tasks:

1. **Email Validation**:
   - Checks if an email is provided
   - Validates the email format using a regular expression
   - Throws an error if validation fails

2. **Password Validation**:
   - Checks if a password is provided
   - Ensures the password is at least 8 characters long
   - Throws an error if validation fails

3. **API Request**:
   - Sends a POST request to the `/storeapp` endpoint with the validated credentials
   - Returns the response data, which should contain the authentication token

### Code Implementation
```javascript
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
```

## Testing
A test script has been created at `/src/test-storeapp.js` to verify the functionality of the `storeapp` method. The script tests:

1. Valid credentials
2. Invalid email format
3. Short password

## Backend Requirements
For this implementation to work correctly, the backend needs to:

1. Have a `/storeapp` endpoint that accepts POST requests
2. Validate the credentials on the server side
3. Return a token in the response data

## Usage Example
```javascript
import { storeapp } from './api/authApi';

try {
  const credentials = {
    email: 'user@example.com',
    password: 'securepassword'
  };
  
  const response = await storeapp(credentials);
  console.log('Authentication successful, token:', response.token);
  
  // Store the token for future authenticated requests
  localStorage.setItem('auth_token', response.token);
} catch (error) {
  console.error('Authentication failed:', error.message);
}
```