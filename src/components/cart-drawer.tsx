"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import {
  HiOutlineX,
  HiOutlineTrash,
  HiOutlineShoppingBag,
  HiOutlineCheckCircle,
  HiArrowRight,
} from "react-icons/hi";

export function CartDrawer() {
  // ALL hooks must be declared unconditionally — no early returns above this block
  const hydrated = useHydrated();
  const { isOpen, close, items, remove, setQty, total, savings, count } = useCart();
  const prevCount = useRef(0);
  const lastAddedId = useRef<string | null>(null);

  // Highlight most-recently-added item
  useEffect(() => {
    const c = count();
    if (c > prevCount.current && items.length > 0) {
      lastAddedId.current = items[items.length - 1]?.id ?? null;
      const t = setTimeout(() => {
        lastAddedId.current = null;
      }, 2500);
      return () => clearTimeout(t);
    }
    prevCount.current = c;
  }, [items, count]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  // ✅ Early return goes AFTER all hooks have been called
  if (!hydrated) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 bg-ink/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-surface z-[70] shadow-2xl
                    transition-transform duration-400 ease-out flex flex-col
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Shopping cart preview"
      >
        {/* ============================================
            HEADER
            ============================================ */}
        <header className="flex items-center justify-between px-6 py-5 border-b border-border bg-elevated">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-md bg-success/15 text-success flex items-center justify-center shrink-0">
              <HiOutlineCheckCircle className="text-xl" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-lg text-ink leading-tight">
                Added to cart
              </p>
              <p className="text-xs text-muted">
                {count()} item{count() !== 1 ? "s" : ""} · Free home collection
              </p>
            </div>
          </div>
          <button
            onClick={close}
            className="w-9 h-9 rounded-md hover:bg-surface flex items-center justify-center shrink-0"
            aria-label="Close cart preview"
          >
            <HiOutlineX className="text-xl" />
          </button>
        </header>

        {/* ============================================
            EMPTY STATE
            ============================================ */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-20 h-20 rounded-md bg-brand-soft flex items-center justify-center text-brand text-3xl mb-5">
              <HiOutlineShoppingBag />
            </div>
            <p className="font-display font-bold text-2xl text-ink mb-2">
              Cart is empty
            </p>
            <p className="text-sm text-muted mb-6 max-w-xs">
              Browse our most-booked health checkups and add them here.
            </p>
            <Link
              href="/packages"
              onClick={close}
              className="btn-primary"
            >
              Explore Packages
            </Link>
          </div>
        ) : (
          <>
            {/* ============================================
                ITEMS LIST
                ============================================ */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
              {items.map((item) => {
                const isJustAdded = item.id === lastAddedId.current;
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 p-4 rounded-md border transition-all ${
                      isJustAdded
                        ? "border-success bg-success/5 ring-2 ring-success/20"
                        : "border-border bg-elevated"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-md flex items-center justify-center font-display font-bold text-lg shrink-0 ${
                        item.type === "package"
                          ? "bg-brand text-brand-ink"
                          : "bg-brand-soft text-brand-deep"
                      }`}
                    >
                      {item.type === "package" ? "★" : "+"}
                    </div>
                    <div className="flex-1 min-w-0">
                      {isJustAdded && (
                        <p className="text-[10px] uppercase tracking-wider font-bold text-success mb-1 flex items-center gap-1">
                          <HiOutlineCheckCircle /> Just added
                        </p>
                      )}
                      <p className="font-medium text-ink text-sm leading-snug line-clamp-2">
                        {item.name}
                      </p>
                      {item.parameters && (
                        <p className="text-xs text-muted mt-0.5">
                          {item.parameters} parameter{item.parameters > 1 ? "s" : ""}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2.5">
                        <div className="flex items-center gap-1.5 border border-border rounded-md bg-surface">
                          <button
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:text-brand text-muted"
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <span className="text-sm font-bold w-5 text-center text-ink">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:text-brand text-muted"
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-display font-bold text-lg text-ink">
                          ₹{item.price * item.qty}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => remove(item.id)}
                      className="text-subtle hover:text-danger transition p-1 shrink-0"
                      aria-label="Remove"
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* ============================================
                FOOTER
                ============================================ */}
            <footer className="border-t border-border bg-surface">
              {savings() > 0 && (
                <div className="px-6 pt-4">
                  <div className="px-3 py-2 rounded-md bg-success/10 text-success text-xs font-bold text-center">
                    You're saving ₹{savings()} on this order
                  </div>
                </div>
              )}

              <div className="p-6">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-xs text-muted">Subtotal</p>
                    <p className="font-display font-bold text-3xl text-ink leading-none mt-1">
                      ₹{total()}
                    </p>
                  </div>
                  <p className="text-xs text-muted text-right max-w-[160px]">
                    Inclusive of all taxes
                    <br />& home collection
                  </p>
                </div>

                {/* Two-button stack — primary checkout + secondary view full cart */}
                <div className="space-y-2.5">
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="btn-primary w-full text-base"
                  >
                    Proceed to checkout
                    <HiArrowRight />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={close}
                    className="block w-full text-center py-3 rounded-md text-sm font-semibold text-brand hover:bg-brand-soft transition"
                  >
                    View full cart →
                  </Link>
                </div>
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
