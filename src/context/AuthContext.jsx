import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('medical-shop-user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('medical-shop-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('medical-shop-user');
    }
  }, [user]);

  const register = async (payload) => {
    setLoading(true);
    try {
      const data = await authService.register(payload);
      setUser(data);
      toast.success('Welcome to Medical Shop.');
      return data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const data = await authService.login(payload);
      setUser(data);
      toast.success(`Welcome back, ${data.name}.`);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully.');
  };

  const refreshProfile = async () => {
    const profile = await authService.getProfile();
    setUser((previous) => ({ ...previous, ...profile, token: previous?.token }));
  };

  const updateProfile = async (payload) => {
    setLoading(true);
    try {
      const data = await authService.updateProfile(payload);
      setUser(data);
      toast.success('Profile updated successfully.');
      return data;
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: Boolean(user?.isAdmin),
      register,
      login,
      logout,
      refreshProfile,
      updateProfile,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
