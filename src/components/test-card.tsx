"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { toast } from "@/lib/toast-store";
import type { Test } from "@/data/tests";
import { HiOutlineClock, HiOutlineBeaker, HiPlus } from "react-icons/hi";

export function TestCard({ test }: { test: Test }) {
  const { add } = useCart();
  const discount = Math.round(((test.mrp - test.price) / test.mrp) * 100);

  return (
    <article className="card card-hover relative p-6 flex flex-col group">
      {test.popular && (
        <span className="absolute -top-2 left-6 pill bg-accent-soft text-ink">
          ★ Most booked
        </span>
      )}

      <Link href={`/tests/${test.slug}`} className="block">
        <p className="text-[10px] uppercase tracking-[0.18em] text-brand font-bold mb-2">
          {test.category}
        </p>
        <h3 className="font-display font-bold text-lg text-ink leading-tight group-hover:text-brand transition-colors">
          {test.name}
        </h3>
      </Link>

      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <HiOutlineBeaker /> {test.parameters} parameter{test.parameters > 1 ? "s" : ""}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <HiOutlineClock /> {test.reportTime}
        </span>
        {test.fasting && (
          <span className="inline-flex items-center gap-1.5 text-accent">
            ● Fasting required
          </span>
        )}
      </div>

      <div className="mt-auto pt-5 flex items-end justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <p className="font-display font-bold text-2xl text-ink">₹{test.price}</p>
            <p className="text-xs text-subtle line-through">₹{test.mrp}</p>
          </div>
          <p className="text-[11px] text-success font-semibold">{discount}% off</p>
        </div>
        <button
          onClick={() => {
            add({
              id: test.id,
              name: test.name,
              slug: test.slug,
              price: test.price,
              mrp: test.mrp,
              type: "test",
              parameters: test.parameters,
            });
            toast.success("Added to cart", test.name);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand text-brand px-4 py-2 text-sm font-medium hover:bg-brand hover:text-brand-ink transition shrink-0"
        >
          <HiPlus className="text-base" /> Add
        </button>
      </div>
    </article>
  );
}
