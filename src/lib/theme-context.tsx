"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";

export type ThemeName = "shakti-red" | "medical-blue" | "clinical" | "midnight" | "heritage";

export const THEMES: { id: ThemeName; label: string; swatch: string[] }[] = [
  { id: "shakti-red", label: "Shakti Red", swatch: ["#dc2626", "#ffffff", "#f59e0b"] },
  { id: "medical-blue", label: "Medical Blue", swatch: ["#1e40af", "#ffffff", "#dc2626"] },
  { id: "clinical", label: "Clinical Teal", swatch: ["#0e7472", "#f8faf9", "#d98a29"] },
  { id: "midnight", label: "Midnight", swatch: ["#40c4bb", "#091116", "#f0a741"] },
  { id: "heritage", label: "Heritage", swatch: ["#8a1919", "#fcf7ee", "#dc821e"] },
];

interface ThemeCtx {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}

const Ctx = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("shakti-red");

  useEffect(() => {
    const stored = localStorage.getItem("shakti-theme") as ThemeName | null;
    if (stored) setThemeState(stored);
  }, []);

  const setTheme = useCallback((t: ThemeName) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("shakti-theme", t);
  }, []);

  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
