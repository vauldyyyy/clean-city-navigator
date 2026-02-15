import React, { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'admin' | 'driver' | null;

interface AuthState {
  isAuthenticated: boolean;
  role: Role;
  userName: string;
  login: (role: Role, name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<Role>(null);
  const [userName, setUserName] = useState('');

  const login = (r: Role, name: string) => {
    setIsAuthenticated(true);
    setRole(r);
    setUserName(name);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setRole(null);
    setUserName('');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
