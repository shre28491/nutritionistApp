'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { users } from '../mock-data';

interface AuthContextType {
  user: User | null;
  login: (role: 'nutritionist' | 'patient') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: 'nutritionist' | 'patient') => {
    const u = users.find(u => u.role === role);
    if (u) setUser(u);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
