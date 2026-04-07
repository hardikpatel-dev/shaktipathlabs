"use client";

/**
 * Hero carousel — auto-rotating announcement / promo banners.
 *
 * Used in the home hero left column. Each slide carries:
 *   - eyebrow (small label)
 *   - headline (big text, dominates the card)
 *   - sub copy (one line)
 *   - CTA button
 *   - background photo (with gradient overlay)
 *
 * Autoplay 6s, pauses on hover, swipeable on mobile via native scroll-snap.
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IMAGERY } from "@/data/imagery";
import {
  HiArrowRight,
  HiOutlineGift,
  HiOutlineLightningBolt,
  HiOutlineHeart,
  HiOutlineSparkles,
} from "react-icons/hi";

interface Slide {
  id: string;
  eyebrow: string;
  headline: string;
  sub: string;
  cta: { label: string; href: string };
  image: string;
  Icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const SLIDES: Slide[] = [
  {
    id: "home-collection",
    eyebrow: "Free home collection",
    headline: "Sample picked up at your doorstep in 30 minutes.",
    sub: "Trained, ID-verified phlebotomist. Cold-chain transport. Reports in 24 hours.",
    cta: { label: "Book home pickup", href: "/book/home-collection" },
    image: IMAGERY.homeCollection,
    Icon: HiOutlineLightningBolt,
    badge: "New",
  },
  {
    id: "discount",
    eyebrow: "Limited-time offer",
    headline: "Get ₹200 off on your first health checkup.",
    sub: "Use code SHAKTI200 at checkout. Valid on packages above ₹999.",
    cta: { label: "Browse packages", href: "/packages" },
    image: IMAGERY.family,
    Icon: HiOutlineGift,
    badge: "Save 20%",
  },
  {
    id: "swasthfit",
    eyebrow: "Most booked package",
    headline: "Shakti Advanced — 92 parameters, ₹1,899.",
    sub: "Full-body checkup across heart, liver, kidney, hormones and inflammation.",
    cta: { label: "View Shakti Advanced", href: "/packages/shakti-advanced" },
    image: IMAGERY.labTech,
    Icon: HiOutlineSparkles,
    badge: "Bestseller",
  },
  {
    id: "senior-care",
    eyebrow: "For your parents",
    headline: "Gentle, dignified senior care — at home.",
    sub: "Senior 60+ checkup with priority phlebotomist & doctor consult included.",
    cta: { label: "View Senior 60+", href: "/packages/shakti-senior" },
    image: IMAGERY.seniorCare,
    Icon: HiOutlineHeart,
  },
];

const AUTOPLAY_MS = 6000;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => {
      setActive((a) => (a + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, paused]);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stage — taller on mobile so headline + CTA stay readable */}
      <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/11] rounded-md overflow-hidden border border-border shadow-2xl bg-ink">
        {SLIDES.map((slide, i) => {
          const isActive = i === active;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="(max-width:1024px) 100vw, 60vw"
                className="object-cover"
              />
              {/* Gradient overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />

              {/* Content */}
              <div className="absolute inset-0 p-6 sm:p-10 lg:p-12 flex flex-col justify-end max-w-2xl">
                {slide.badge && (
                  <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-accent text-ink text-[11px] font-bold uppercase tracking-wider mb-3">
                    {slide.badge}
                  </span>
                )}
                <p className="text-accent text-[11px] uppercase tracking-[0.2em] font-bold mb-2 flex items-center gap-2">
                  <slide.Icon className="text-base" /> {slide.eyebrow}
                </p>
                <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl lg:text-4xl leading-[1.05] mb-3">
                  {slide.headline}
                </h2>
                <p className="text-white/80 text-sm sm:text-base mb-5 max-w-lg leading-relaxed">
                  {slide.sub}
                </p>
                <Link
                  href={slide.cta.href}
                  className="inline-flex items-center gap-2 self-start bg-white text-ink px-5 py-3 rounded-md font-bold hover:bg-accent transition text-sm group"
                >
                  {slide.cta.label}
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}

        {/* Bottom-right dot navigation */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-md transition-all ${
                i === active
                  ? "w-8 bg-accent"
                  : "w-4 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
          <div
            key={`${active}-${paused}`}
            className="h-full bg-accent"
            style={{
              animation: paused
                ? "none"
                : `progress ${AUTOPLAY_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
