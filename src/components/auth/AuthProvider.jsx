import { createContext, useContext, useState, useEffect } from 'react';
import { getUser } from '../../api/authApi';
import { getToken } from '../../api/axiosConfig';

// Create context
const AuthContext = createContext(null);

// Custom hook to use the auth context
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth provider component
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is authenticated on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Only fetch user if we have a token
        const token = getToken();
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }
        
        setLoading(true);
        const response = await getUser();
        setUser(response.data);
        setError(null);
      } catch (err) {
        setUser(null);
        setError('Failed to fetch user');
        console.error('Error fetching user:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Update user data
  const updateUser = (userData) => {
    setUser(userData);
  };

  // Clear user data (for logout)
  const clearUser = () => {
    setUser(null);
  };

  // Get user role
  const getUserRole = () => {
    return user?.role || null;
  };

  // Context value
  const value = {
    user,
    loading,
    error,
    updateUser,
    clearUser,
    isAuthenticated: !!user,
    getUserRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;