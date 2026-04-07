"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

interface AuthCtx {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (data: { name: string; email: string; password: string; phone: string }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);

const STORAGE_KEY = "shakti-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login = useCallback(async (email: string, password: string) => {
    // Mock — in production, call /api/auth/login
    await new Promise((r) => setTimeout(r, 600));
    if (!email || !password) return { ok: false, error: "Email & password required" };
    if (password.length < 6) return { ok: false, error: "Password too short" };
    persist({
      id: crypto.randomUUID(),
      name: email.split("@")[0],
      email,
      avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${email}`,
    });
    return { ok: true };
  }, []);

  const signup = useCallback(
    async (data: { name: string; email: string; password: string; phone: string }) => {
      await new Promise((r) => setTimeout(r, 700));
      if (data.password.length < 6) return { ok: false, error: "Password must be 6+ chars" };
      persist({
        id: crypto.randomUUID(),
        name: data.name,
        email: data.email,
        phone: data.phone,
        avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${data.name}`,
      });
      return { ok: true };
    },
    []
  );

  const logout = useCallback(() => persist(null), []);

  return (
    <Ctx.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
