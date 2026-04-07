"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-store";
import {
  HiOutlineHome,
  HiOutlinePhone,
  HiOutlineShoppingBag,
  HiOutlineSearch,
  HiOutlineUser,
} from "react-icons/hi";

const HIDDEN_ON = ["/login", "/signup", "/checkout", "/cart"];

export function MobileActionBar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const cartCount = hydrated ? count() : 0;

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <>
      {/* Spacer to prevent content from being hidden behind bar */}
      <div className="lg:hidden h-20" aria-hidden />

      <nav
        aria-label="Primary mobile actions"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-border"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5 max-w-md mx-auto">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center gap-1 py-3 ${
              pathname === "/" ? "text-brand" : "text-muted"
            }`}
          >
            <HiOutlineHome className="text-xl" />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link
            href="/tests"
            className={`flex flex-col items-center justify-center gap-1 py-3 ${
              pathname.startsWith("/tests") ? "text-brand" : "text-muted"
            }`}
          >
            <HiOutlineSearch className="text-xl" />
            <span className="text-[10px] font-medium">Search</span>
          </Link>
          {/* Center call action — visually emphasized */}
          <a
            href="tel:18001002000"
            aria-label="Call Shaktipathlabs"
            className="relative flex items-center justify-center"
          >
            <span className="absolute -top-5 w-14 h-14 rounded-full bg-brand text-brand-ink flex items-center justify-center shadow-[0_8px_24px_-8px_rgb(var(--brand)/0.6)]">
              <HiOutlinePhone className="text-2xl" />
            </span>
          </a>
          <Link
            href="/cart"
            className={`flex flex-col items-center justify-center gap-1 py-3 relative ${
              pathname.startsWith("/cart") ? "text-brand" : "text-muted"
            }`}
          >
            <HiOutlineShoppingBag className="text-xl" />
            <span className="text-[10px] font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-[calc(50%-18px)] min-w-[16px] h-4 px-1 rounded-full bg-accent text-[9px] font-bold text-ink flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/dashboard"
            className={`flex flex-col items-center justify-center gap-1 py-3 ${
              pathname.startsWith("/dashboard") ? "text-brand" : "text-muted"
            }`}
          >
            <HiOutlineUser className="text-xl" />
            <span className="text-[10px] font-medium">Account</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
