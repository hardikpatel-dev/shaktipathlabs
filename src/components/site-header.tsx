"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  HiOutlineShoppingBag,
  HiOutlineUser,
  HiOutlineSearch,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlinePhone,
} from "react-icons/hi";
import { useCart } from "@/lib/cart-store";
import { useAuth } from "@/lib/auth-context";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { HeaderSearch } from "@/components/header-search";
import { Logo, Wordmark } from "@/components/logo";

const NAV = [
  { href: "/tests", label: "Tests" },
  { href: "/packages", label: "Packages" },
  { href: "/radiology", label: "Scans" },
  { href: "/book/home-collection", label: "Home pickup" },
  { href: "/report", label: "Reports" },
  { href: "/locate", label: "Centres" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();
  const pathname = usePathname();

  // Avoid hydration mismatch — Zustand persist hydrates after mount,
  // so the cart count is 0 on server render but populated on client.
  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  const cartCount = hydrated ? count() : 0;

  return (
    <>
      {/* Yellow utility strip — Patients / Doctors / Business / Investors */}
      <div className="hidden md:block bg-accent text-ink text-xs font-semibold">
        <div className="container-x flex items-center justify-between py-2.5">
          <nav className="flex items-center gap-6 uppercase tracking-wider">
            <Link href="/" className="hover:text-brand transition">Patients</Link>
            <Link href="/about" className="hover:text-brand transition">Doctors</Link>
            <Link href="/enquiry" className="hover:text-brand transition">Business Partnership</Link>
            <Link href="/about" className="hover:text-brand transition">About Us</Link>
            <Link href="/blog" className="hover:text-brand transition">Blog</Link>
            <Link href="/faq" className="hover:text-brand transition">FAQs</Link>
          </nav>
          <div className="flex items-center gap-5">
            <a href="tel:+918001002000" className="flex items-center gap-1.5 hover:text-brand transition">
              <HiOutlinePhone className="text-sm" /> 1800-100-2000
            </a>
            <Link href="/enquiry" className="hover:text-brand transition">
              Corporate Enquiry
            </Link>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-surface/85 backdrop-blur-xl border-b border-border"
            : "bg-bg/60 backdrop-blur-md"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-3 xl:gap-6 h-[68px] lg:h-[76px]">
          <Link href="/" className="flex items-center gap-1.5 shrink-0 group">
            <Logo size={50} className="transition-transform duration-200 ease-out group-hover:scale-105" />
            <Wordmark />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 xl:px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  pathname.startsWith(item.href)
                    ? "text-brand"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {pathname.startsWith(item.href) && (
                  <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-brand" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <HeaderSearch />

            <ThemeSwitcher />

            <Link
              href="/cart"
              aria-label={`View cart, ${cartCount} items`}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-muted hover:text-brand hover:bg-brand-soft transition"
            >
              <HiOutlineShoppingBag className="text-lg" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-[10px] font-bold text-ink flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 pl-1 pr-3 h-10 rounded-full bg-brand-soft text-brand-deep font-medium text-sm hover:bg-brand hover:text-brand-ink transition whitespace-nowrap max-w-[140px]"
              >
                <span className="w-8 h-8 rounded-full bg-brand text-brand-ink flex items-center justify-center text-xs font-bold shrink-0">
                  {user.name[0]?.toUpperCase()}
                </span>
                <span className="hidden xl:inline truncate">{user.name.split(" ")[0]}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-sm font-medium text-ink hover:text-brand transition"
              >
                <HiOutlineUser /> Login
              </Link>
            )}

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full text-ink hover:bg-brand-soft transition"
            >
              {mobileOpen ? <HiOutlineX className="text-xl" /> : <HiOutlineMenu className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-[grid-template-rows] duration-300 grid ${
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="container-x py-4 flex flex-col gap-1 border-t border-border">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-3 px-2 text-base font-medium text-ink border-b border-border/60 flex items-center justify-between"
                >
                  {item.label}
                  <span className="text-subtle">→</span>
                </Link>
              ))}
              <div className="flex gap-2 mt-4">
                {user ? (
                  <Link href="/dashboard" className="btn-primary flex-1">
                    My Dashboard
                  </Link>
                ) : (
                  <>
                    <Link href="/login" className="btn-ghost flex-1">Login</Link>
                    <Link href="/signup" className="btn-primary flex-1">Sign Up</Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
