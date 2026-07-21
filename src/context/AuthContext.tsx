import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../services/authService';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  login: (token: string, userInfo: User) => void;
  logout: () => void;
  isAdmin: () => boolean;
  isReferee: () => boolean;
  isSubmitter: () => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      const userInfoString = localStorage.getItem('user');

      if (token && userInfoString) {
        try {
          const parsedUser = JSON.parse(userInfoString) as User;
          setUser(parsedUser);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to parse user info', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = (token: string, userInfo: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userInfo));
    setUser(userInfo);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const isAdmin = (): boolean => {
    return user?.role === 'admin';
  };

  const isReferee = (): boolean => {
    return user?.role === 'referee';
  };

  const isSubmitter = (): boolean => {
    return user?.role === 'submitter';
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user, login, logout, isAdmin, isReferee, isSubmitter }}>
      {children}
    </AuthContext.Provider>
  );
};