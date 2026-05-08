import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login as loginAPI, register as registerAPI, getMe } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      getMe()
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await loginAPI({ email, password });
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  }, []);

  const register = useCallback(async (username, email, password) => {
    const res = await registerAPI({ username, email, password });
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
  }, []);

  const updateBookmarks = useCallback((storyId, isBookmarked) => {
    setUser((prev) => {
      if (!prev) return prev;
      const bookmarks = isBookmarked
        ? [...(prev.bookmarks || []), storyId]
        : (prev.bookmarks || []).filter((id) => id !== storyId);
      return { ...prev, bookmarks };
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateBookmarks }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
