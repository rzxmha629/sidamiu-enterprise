import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User, Role, LoginCredentials } from '../types';
import { authService } from '../services/auth.service';
import { API_CONFIG } from '../config/api.config';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  hasRole: (role: Role) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(API_CONFIG.USER_KEY);
    const storedToken = localStorage.getItem(API_CONFIG.TOKEN_KEY);
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      const { user: userData, token } = await authService.login(credentials);
      setUser(userData);
      localStorage.setItem(API_CONFIG.USER_KEY, JSON.stringify(userData));
      localStorage.setItem(API_CONFIG.TOKEN_KEY, token);
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem(API_CONFIG.USER_KEY);
      localStorage.removeItem(API_CONFIG.TOKEN_KEY);
    }
  }, []);

  const hasRole = useCallback((role: Role) => {
    return user?.role === role;
  }, [user]);

  const hasAnyRole = useCallback((roles: Role[]) => {
    return user ? roles.includes(user.role) : false;
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasRole,
    hasAnyRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}