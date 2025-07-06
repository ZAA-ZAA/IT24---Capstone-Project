import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

// Sample user data for testing without backend
const sampleUsers = {
  admin: {
    id: 1,
    username: 'admin',
    user_type: 'admin',
    full_name: 'System Administrator',
    email: 'admin@divinelife.com'
  },
  staff: {
    id: 2,
    username: 'staff',
    user_type: 'cemetery_staff',
    full_name: 'Cemetery Staff',
    email: 'staff@divinelife.com'
  },
  cashier: {
    id: 3,
    username: 'cashier',
    user_type: 'cashier',
    full_name: 'Cashier',
    email: 'cashier@divinelife.com'
  },
  customer: {
    id: 4,
    username: 'customer',
    user_type: 'customer',
    full_name: 'John Doe',
    email: 'customer@example.com'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Remove authentication check on mount - no backend needed
  useEffect(() => {
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Simple sample login logic - no backend validation
    const sampleUser = sampleUsers[username];
    
    if (sampleUser && (password === '123' || password === 'admin123' || password === 'staff123' || password === 'cashier123' || password === 'customer123')) {
      setUser(sampleUser);
      localStorage.setItem('user', JSON.stringify(sampleUser));
      
      // Redirect based on user role
      switch (sampleUser.user_type) {
        case 'admin':
        case 'cemetery_staff':
        case 'cashier':
          navigate('/dashboard');
          break;
        case 'customer':
          navigate('/dashboard/customer-dashboard');
          break;
        default:
          navigate('/auth/sign-in');
      }
      return { success: true, user: sampleUser };
    } else {
      return { success: false, message: 'Invalid username or password' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/auth/sign-in');
  };

  // Update user profile (email, contact, photo)
  const updateProfile = (updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
  };

  const value = {
    user,
    login,
    logout,
    loading,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 