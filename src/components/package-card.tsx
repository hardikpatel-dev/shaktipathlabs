"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { toast } from "@/lib/toast-store";
import type { Package } from "@/data/tests";
import { HiOutlineClock, HiOutlineCheck, HiArrowRight } from "react-icons/hi";

export function PackageCard({ pkg, featured = false }: { pkg: Package; featured?: boolean }) {
  const { add } = useCart();
  const discount = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);

  return (
    <article
      className={`relative rounded-md border overflow-hidden flex flex-col
                  ${featured
                    ? "bg-brand-deep text-brand-ink border-brand-deep lg:scale-[1.02] shadow-[0_30px_80px_-40px_rgb(var(--brand)/0.6)]"
                    : "bg-surface border-border card-hover"}`}
    >
      <div className="relative p-7 flex flex-col h-full">
        {pkg.popular && (
          <span
            className={`pill self-start mb-4 ${
              featured ? "bg-accent text-ink" : ""
            }`}
          >
            ★ Bestseller
          </span>
        )}

        <p className={`text-[11px] uppercase tracking-[0.16em] font-bold mb-2 ${featured ? "text-accent" : "text-brand"}`}>
          {pkg.tagline}
        </p>
        <h3 className={`font-display font-bold text-3xl leading-[1.05] mb-3 ${featured ? "text-brand-ink" : "text-ink"}`}>
          {pkg.name}
        </h3>
        <p className={`text-sm leading-relaxed mb-5 ${featured ? "text-brand-ink/80" : "text-muted"}`}>
          {pkg.description}
        </p>

        <div className={`flex flex-wrap gap-x-5 gap-y-2 text-xs mb-5 ${featured ? "text-brand-ink/70" : "text-muted"}`}>
          <span><strong className={featured ? "text-brand-ink" : "text-ink"}>{pkg.parameters}</strong> parameters</span>
          <span><strong className={featured ? "text-brand-ink" : "text-ink"}>{pkg.testCount}</strong> tests</span>
          <span className="inline-flex items-center gap-1"><HiOutlineClock /> {pkg.reportTime}</span>
        </div>

        <ul className="space-y-2 mb-6">
          {pkg.highlights.slice(0, 3).map((h, i) => (
            <li key={i} className={`flex items-start gap-2 text-sm ${featured ? "text-brand-ink/90" : "text-ink"}`}>
              <HiOutlineCheck className={`mt-0.5 shrink-0 ${featured ? "text-accent" : "text-brand"}`} />
              {h}
            </li>
          ))}
        </ul>

        <div className={`mt-auto pt-5 border-t ${featured ? "border-brand-ink/15" : "border-border"}`}>
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="flex items-baseline gap-2">
                <span className={`font-display font-bold text-4xl ${featured ? "text-brand-ink" : "text-ink"}`}>
                  ₹{pkg.price}
                </span>
                <span className={`text-sm line-through ${featured ? "text-brand-ink/40" : "text-subtle"}`}>
                  ₹{pkg.mrp}
                </span>
              </div>
              <p className={`text-xs font-semibold ${featured ? "text-accent" : "text-success"}`}>
                Save {discount}% · ₹{pkg.mrp - pkg.price}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                add({
                  id: pkg.id,
                  name: pkg.name,
                  slug: pkg.slug,
                  price: pkg.price,
                  mrp: pkg.mrp,
                  type: "package",
                  parameters: pkg.parameters,
                });
                toast.success("Added to cart", pkg.name);
              }}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium transition
                          ${featured
                            ? "bg-accent text-ink hover:bg-brand-ink hover:text-brand-deep"
                            : "bg-brand text-brand-ink hover:bg-brand-deep"}`}
            >
              Book Now <HiArrowRight />
            </button>
            <Link
              href={`/packages/${pkg.slug}`}
              className={`inline-flex items-center justify-center w-12 h-12 rounded-full border transition
                          ${featured
                            ? "border-brand-ink/30 text-brand-ink hover:bg-brand-ink hover:text-brand-deep"
                            : "border-border text-muted hover:border-brand hover:text-brand"}`}
              aria-label="View details"
            >
              →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
