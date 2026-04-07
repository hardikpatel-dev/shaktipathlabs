"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme, THEMES } from "@/lib/theme-context";
import { HiOutlineColorSwatch } from "react-icons/hi";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Change theme"
        className="w-10 h-10 inline-flex items-center justify-center rounded-full text-muted hover:text-brand hover:bg-brand-soft transition"
      >
        <HiOutlineColorSwatch className="text-lg" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-64 card p-3 shadow-2xl animate-fade-up z-50">
          <p className="text-[10px] uppercase tracking-[0.18em] text-subtle px-2 pb-2">
            Theme palette
          </p>
          <div className="flex flex-col gap-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                className={`flex items-center gap-3 px-2 py-2 rounded-md text-left transition ${
                  theme === t.id
                    ? "bg-brand-soft text-brand-deep"
                    : "hover:bg-elevated text-ink"
                }`}
              >
                <div className="flex -space-x-1">
                  {t.swatch.map((s, i) => (
                    <span
                      key={i}
                      className="w-5 h-5 rounded-full border-2 border-surface"
                      style={{ background: s }}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium flex-1">{t.label}</span>
                {theme === t.id && (
                  <span className="text-xs text-brand">●</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
