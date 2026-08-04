import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthUser {
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, _password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Demo-only auth. Swap for Supabase Auth (per the project spec) before going live:
// supabase.auth.signInWithPassword({ email, password }).
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem('neighbourhood-user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const login: AuthContextValue['login'] = async (email) => {
    await new Promise((r) => setTimeout(r, 600));
    const isAdmin = email.toLowerCase().includes('admin');
    const nextUser: AuthUser = {
      name: isAdmin ? 'Meera Iyer' : email.split('@')[0],
      email,
      role: isAdmin ? 'admin' : 'customer',
    };
    setUser(nextUser);
    window.localStorage.setItem('neighbourhood-user', JSON.stringify(nextUser));
    return { success: true, message: `Welcome back, ${nextUser.name.split(' ')[0]}.` };
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem('neighbourhood-user');
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
