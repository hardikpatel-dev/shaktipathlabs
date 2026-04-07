"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TESTS, PACKAGES } from "@/data/tests";
import { HiOutlineSearch, HiOutlineX, HiArrowRight } from "react-icons/hi";

export function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open with Cmd/Ctrl + K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    else setQ("");
  }, [open]);

  const results = useMemo(() => {
    if (!q.trim()) return { tests: [], packages: [] };
    const lower = q.toLowerCase();
    return {
      tests: TESTS.filter((t) => t.name.toLowerCase().includes(lower) || t.category.includes(lower)).slice(0, 6),
      packages: PACKAGES.filter((p) => p.name.toLowerCase().includes(lower) || p.tagline.toLowerCase().includes(lower)).slice(0, 4),
    };
  }, [q]);

  const POPULAR = ["Vitamin D", "Thyroid", "HbA1c", "Lipid Profile", "CBC", "Dengue"];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search tests"
        className="hidden sm:inline-flex items-center gap-2 h-10 px-3 xl:px-4 rounded-full border border-border bg-elevated text-muted hover:border-brand hover:text-brand transition text-sm whitespace-nowrap"
      >
        <HiOutlineSearch className="text-base shrink-0" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden xl:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface border border-border">⌘K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl card overflow-hidden shadow-2xl animate-fade-up"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <HiOutlineSearch className="text-2xl text-muted" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tests, packages, health concerns..."
                className="flex-1 bg-transparent border-none outline-none text-lg text-ink placeholder:text-subtle"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && q.trim()) {
                    router.push(`/tests?q=${encodeURIComponent(q)}`);
                    setOpen(false);
                  }
                }}
              />
              <button
                onClick={() => setOpen(false)}
                className="text-subtle hover:text-ink"
                aria-label="Close"
              >
                <HiOutlineX className="text-xl" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {!q && (
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-subtle mb-3">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQ(s)}
                        className="chip"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q && results.packages.length > 0 && (
                <div className="p-3">
                  <p className="text-xs uppercase tracking-wider text-subtle px-3 py-2">Packages</p>
                  {results.packages.map((p) => (
                    <Link
                      key={p.id}
                      href={`/packages/${p.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-md hover:bg-elevated group"
                    >
                      <div className="w-10 h-10 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center font-display">★</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-ink group-hover:text-brand">{p.name}</p>
                        <p className="text-xs text-muted">{p.parameters} parameters · ₹{p.price}</p>
                      </div>
                      <HiArrowRight className="text-subtle group-hover:text-brand" />
                    </Link>
                  ))}
                </div>
              )}

              {q && results.tests.length > 0 && (
                <div className="p-3 border-t border-border">
                  <p className="text-xs uppercase tracking-wider text-subtle px-3 py-2">Tests</p>
                  {results.tests.map((t) => (
                    <Link
                      key={t.id}
                      href={`/tests/${t.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-md hover:bg-elevated group"
                    >
                      <div className="w-10 h-10 rounded-md bg-accent-soft text-ink flex items-center justify-center font-display">+</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-ink group-hover:text-brand">{t.name}</p>
                        <p className="text-xs text-muted">{t.parameters} param{t.parameters > 1 ? "s" : ""} · ₹{t.price}</p>
                      </div>
                      <HiArrowRight className="text-subtle group-hover:text-brand" />
                    </Link>
                  ))}
                </div>
              )}

              {q && results.tests.length === 0 && results.packages.length === 0 && (
                <div className="p-10 text-center text-muted">
                  <p className="font-display text-xl text-ink mb-1">No results for "{q}"</p>
                  <p className="text-sm">Try a different keyword, or browse all tests.</p>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-border bg-elevated text-xs text-muted flex items-center justify-between">
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-surface border border-border">↵</kbd> to search all</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-surface border border-border">esc</kbd> to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
