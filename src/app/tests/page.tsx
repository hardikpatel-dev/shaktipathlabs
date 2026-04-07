"use client";

import { useMemo, useState } from "react";
import { TESTS, CATEGORIES } from "@/data/tests";
import { TestCard } from "@/components/test-card";
import { CategoryIcon } from "@/components/category-icon";
import { HiOutlineSearch, HiOutlineAdjustments } from "react-icons/hi";

export default function TestsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [sort, setSort] = useState<"popular" | "low" | "high">("popular");

  const filtered = useMemo(() => {
    let list = [...TESTS];
    if (cat) list = list.filter((t) => t.category === cat);
    if (q) list = list.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "popular") list.sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    return list;
  }, [q, cat, sort]);

  return (
    <>
      {/* Header */}
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">3,000+ tests across 12 specialties</p>
            <h1 className="display-h1">
              Find your test.<br />
              <em className="text-brand not-italic">Book in 60 seconds.</em>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <HiOutlineSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search 'thyroid', 'vitamin D'..."
                className="input pl-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters strip */}
      <div className="border-y border-border bg-elevated">
        <div className="container-x flex items-center gap-3 py-4 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setCat(null)}
            className={`chip whitespace-nowrap ${
              !cat ? "border-brand bg-brand text-brand-ink" : ""
            }`}
          >
            All categories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`chip whitespace-nowrap ${
                cat === c.id ? "border-brand bg-brand text-brand-ink" : ""
              }`}
            >
              <CategoryIcon name={c.icon} className="text-base" /> {c.label}
            </button>
          ))}
        </div>
      </div>

      <section className="container-x py-fluid-lg">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted">
            <strong className="text-ink">{filtered.length}</strong> tests
            {cat && <> in <strong className="text-ink">{CATEGORIES.find((c) => c.id === cat)?.label}</strong></>}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <HiOutlineAdjustments className="text-muted" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "popular" | "low" | "high")}
              className="bg-transparent border-none text-ink focus:outline-none"
            >
              <option value="popular">Most popular</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-fluid-xl">
            <p className="font-display text-2xl text-ink mb-2">No tests found</p>
            <p className="text-muted">Try a different search or clear filters.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((t) => (
              <TestCard key={t.id} test={t} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
