import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, setAuthTokenGetter } from '@workspace/api-client-react';

interface AuthCtx {
  user: UserProfile | null;
  token: string | null;
  login: (token: string, user: UserProfile) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isFarmer: boolean;
}

const AuthContext = createContext<AuthCtx | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuthTokenGetter(() => localStorage.getItem('cropai_token'));
    const t = localStorage.getItem('cropai_token');
    const u = localStorage.getItem('cropai_user');
    if (t && u) {
      try { setToken(t); setUser(JSON.parse(u)); } catch {}
    }
    setReady(true);
  }, []);

  const login = (newToken: string, newUser: UserProfile) => {
    localStorage.setItem('cropai_token', newToken);
    localStorage.setItem('cropai_user', JSON.stringify(newUser));
    setToken(newToken); setUser(newUser);
  };
  const logout = () => {
    localStorage.removeItem('cropai_token'); localStorage.removeItem('cropai_user');
    setToken(null); setUser(null);
  };

  if (!ready) return <div className="d-flex justify-content-center align-items-center" style={{height:'100vh'}}><div className="spinner-border spinner-crop" /></div>;

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, isAdmin: user?.role === 'admin', isFarmer: user?.role === 'farmer' }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}