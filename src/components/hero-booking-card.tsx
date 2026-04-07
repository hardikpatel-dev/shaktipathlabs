"use client";

/**
 * Hero booking card — refined.
 *
 * HIERARCHY (only ONE primary action):
 *   1° SEARCH         — yellow submit button (the conversion path)
 *   2° TWO BUTTONS    — outlined ghost style with red icon + label
 *   3° THREE TILES    — neutral cards with red icon, no red fill
 *
 * Why: 5 red rectangles in the previous version meant nothing was primary.
 * Quieter ≠ generic. Quieter = clearer hierarchy through restraint.
 */

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  HiOutlineSearch,
  HiOutlineDocumentDownload,
  HiOutlineCloudUpload,
  HiOutlineLocationMarker,
  HiArrowRight,
} from "react-icons/hi";
import { GiTestTubes, GiBodyHeight } from "react-icons/gi";

const QUICK_TILES = [
  { href: "/report", label: "Download Report", icon: HiOutlineDocumentDownload },
  { href: "/checkout", label: "Upload Prescription", icon: HiOutlineCloudUpload },
  { href: "/locate", label: "Find Centre", icon: HiOutlineLocationMarker },
];

export function HeroBookingCard() {
  const router = useRouter();
  const [q, setQ] = useState("");

  return (
    <div className="card-elevated p-6 sm:p-7">
      {/* Eyebrow */}
      <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-bold text-center mb-5">
        Book a test online
      </p>

      {/* === PRIMARY: Search === */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/tests${q ? `?q=${encodeURIComponent(q)}` : ""}`);
        }}
        className="relative"
      >
        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-muted pointer-events-none" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search 3,000+ tests"
          className="w-full pl-12 pr-14 py-4 rounded-md border-2 border-border bg-elevated text-ink placeholder:text-subtle focus:border-brand focus:ring-4 focus:ring-brand/10 focus:outline-none transition font-medium"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-accent text-ink flex items-center justify-center hover:bg-accent/90 transition"
        >
          <HiOutlineSearch className="text-lg" />
        </button>
      </form>

      {/* OR divider — clean, equal sides */}
      <div className="flex items-center gap-3 my-5">
        <span className="flex-1 h-px bg-border" />
        <span className="text-[10px] text-subtle uppercase tracking-[0.2em] font-bold">
          or browse
        </span>
        <span className="flex-1 h-px bg-border" />
      </div>

      {/* === SECONDARY: Two outlined buttons (NOT filled red) === */}
      <div className="space-y-2">
        <Link
          href="/packages"
          className="group flex items-center justify-between w-full rounded-md border border-border bg-surface px-4 py-3.5 hover:border-brand hover:bg-brand-soft/40 transition"
        >
          <span className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
              <GiBodyHeight className="text-lg" />
            </span>
            <span className="font-semibold text-ink text-sm">
              Popular Tests &amp; Packages
            </span>
          </span>
          <HiArrowRight className="text-subtle group-hover:text-brand group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          href="/radiology"
          className="group flex items-center justify-between w-full rounded-md border border-border bg-surface px-4 py-3.5 hover:border-brand hover:bg-brand-soft/40 transition"
        >
          <span className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
              <GiTestTubes className="text-lg" />
            </span>
            <span className="font-semibold text-ink text-sm">
              Radiology &amp; Scans
            </span>
          </span>
          <HiArrowRight className="text-subtle group-hover:text-brand group-hover:translate-x-0.5 transition-all" />
        </Link>
      </div>

      {/* === TERTIARY: Three quick utility tiles (ghost, no red fill) === */}
      <div className="grid grid-cols-3 gap-2 mt-5 pt-5 border-t border-border">
        {QUICK_TILES.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col items-center text-center gap-2 px-1 py-3 rounded-md hover:bg-elevated transition"
          >
            <span className="w-10 h-10 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
              <Icon className="text-lg" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-muted leading-[1.2] group-hover:text-ink transition-colors">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
