'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../axios';
import type { Artist } from '../types';

type AuthContextType = {
  user: Artist | null;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  refresh: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Artist | null>(null);

  const refresh = async () => {
    try {
      const res = await api.get<Artist>('/artist/me');
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <AuthContext.Provider value={{ user, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
   

