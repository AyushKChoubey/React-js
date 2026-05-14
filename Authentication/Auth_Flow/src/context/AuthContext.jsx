import React, { createContext, useState, useCallback, useEffect } from 'react';

export const AuthContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback((email, password) => {
    setLoading(true);
    setError(null);

    return fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((data) => {
            throw new Error(data.message || 'Login failed');
          });
        }
        return res.json();
      })
      .then((data) => {
        const userData = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          token: data.token,
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', data.token);
        setLoading(false);
        return userData;
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
        throw err;
      });
  }, []);

  const register = useCallback((email, password, confirmPassword) => {
    setLoading(true);
    setError(null);

    return fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: email.split('@')[0],
        email,
        password,
        confirmPassword,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((data) => {
            throw new Error(
              data.message ||
                data.errors?.[0]?.msg ||
                'Registration failed'
            );
          });
        }
        return res.json();
      })
      .then((data) => {
        const userData = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.name,
          token: data.token,
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', data.token);
        setLoading(false);
        return userData;
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
        throw err;
      });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

