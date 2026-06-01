// ----------------------------------------------------------------------
// FILE: src/api/clientAxiosConfig.js
// DESC: Dedicated Axios instance for client-facing API requests with Magic Link authentication.
// ----------------------------------------------------------------------
import axios from 'axios';

const clientApi = axios.create({
    baseURL: 'https://crm.ozeeweb.com.au/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    }
});

// Request interceptor to add the client auth token to the Authorization header
clientApi.interceptors.request.use(
    (config) => {
        // Prefer persisted client auth_token obtained from /shared verification
        const storedAuthToken = localStorage.getItem('client_auth_token');
        if (storedAuthToken) {
            config.headers['Authorization'] = `Bearer ${storedAuthToken}`;
            return config;
        }
        // Fallback: support legacy/magic-link direct usage via ?token=...
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
clientApi.interceptors.response.use(
    response => response,
    error => {
        // Handle 401/403 errors specifically for magic link issues
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            console.error('Magic link authentication failed:', error.response.data.message);
            // You can redirect to an error page here if needed
        }
        return Promise.reject(error);
    }
);

export default clientApi;
