import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile } from '@workspace/api-client-react';
import { setAuthTokenGetter } from '@workspace/api-client-react';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  login: (token: string, user: UserProfile) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isFarmer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Call setAuthTokenGetter once at app startup
    setAuthTokenGetter(() => localStorage.getItem('cropai_token'));
    
    const storedToken = localStorage.getItem('cropai_token');
    const storedUser = localStorage.getItem('cropai_user');
    
    if (storedToken && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
      } catch (e) {
        // Invalid JSON, clear storage
        localStorage.removeItem('cropai_token');
        localStorage.removeItem('cropai_user');
      }
    }
    setIsInitialized(true);
  }, []);

  const login = (newToken: string, newUser: UserProfile) => {
    localStorage.setItem('cropai_token', newToken);
    localStorage.setItem('cropai_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('cropai_token');
    localStorage.removeItem('cropai_user');
    setToken(null);
    setUser(null);
  };

  if (!isInitialized) return null; // Or a full-screen loading spinner

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token && !!user,
        isAdmin: user?.role === 'admin',
        isFarmer: user?.role === 'farmer',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}