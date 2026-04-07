"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  HiOutlineDocumentText,
  HiOutlineCalendar,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlineDownload,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlinePlus,
} from "react-icons/hi";

const FAMILY = [
  { name: "Sunita (Mother)", age: 58, lastTest: "2 months ago" },
  { name: "Rajesh (Father)", age: 62, lastTest: "1 month ago" },
  { name: "Aarav (Son)", age: 12, lastTest: "Never" },
];

const MOCK_ORDERS = [
  {
    id: "SHK24189",
    name: "Shakti Advanced Full-Body",
    date: "12 Mar 2026",
    status: "Report ready",
    amount: 1899,
  },
  {
    id: "SHK24102",
    name: "Vitamin D + B12",
    date: "28 Feb 2026",
    status: "Report ready",
    amount: 1499,
  },
  {
    id: "SHK24011",
    name: "HbA1c",
    date: "10 Feb 2026",
    status: "In progress",
    amount: 449,
  },
];

export default function DashboardPage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (!user) return null;

  return (
    <section className="container-x py-fluid-lg">
      {/* Header */}
      <div className="grid lg:grid-cols-12 gap-8 items-end mb-fluid-md">
        <div className="lg:col-span-8">
          <p className="section-eyebrow mb-3">Welcome back, {user.name.split(" ")[0]}</p>
          <h1 className="display-h1">
            Your health<br />
            <span className="text-brand">dashboard</span>
          </h1>
        </div>
        <div className="lg:col-span-4 flex gap-2 lg:justify-end">
          <Link href="/packages" className="btn-primary">Book a test</Link>
          <button onClick={logout} className="btn-ghost" aria-label="Logout">
            <HiOutlineLogout />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 lg:order-first">
          <div className="card p-5 sticky top-28">
            <div className="flex items-center gap-3 pb-5 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-brand text-brand-ink flex items-center justify-center font-display text-xl">
                {user.name[0]?.toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-ink truncate">{user.name}</p>
                <p className="text-xs text-muted truncate">{user.email}</p>
              </div>
            </div>
            <nav className="mt-3 flex flex-col gap-1">
              {[
                ["Overview", HiOutlineCalendar, "/dashboard"],
                ["My reports", HiOutlineDocumentText, "/dashboard"],
                ["Settings", HiOutlineCog, "/dashboard"],
              ].map(([label, Icon, href]) => {
                const I = Icon as React.ComponentType<{ className?: string }>;
                return (
                  <Link
                    key={label as string}
                    href={href as string}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-muted hover:text-brand hover:bg-brand-soft/40"
                  >
                    <I className="text-lg" /> {label as string}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <div className="lg:col-span-9 space-y-6">
          {/* Stats — editorial inline, not icon cards */}
          <div className="card p-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                ["12", "Tests this year"],
                ["3", "Reports ready"],
                ["1", "Upcoming"],
                ["₹14,300", "Spent"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-ink">{n}</p>
                  <p className="text-xs text-muted uppercase tracking-wider mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Family profiles */}
          <div className="card p-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-2xl text-ink">Family profiles</h2>
                <p className="text-xs text-muted mt-0.5">Track reports for everyone you care for</p>
              </div>
              <button className="btn-ghost text-sm px-4 py-2">
                <HiOutlinePlus /> Add
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {FAMILY.map((f) => (
                <button
                  key={f.name}
                  className="text-left p-4 rounded-md border border-border hover:border-brand transition"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-soft text-brand-deep flex items-center justify-center font-display mb-2">
                    {f.name[0]}
                  </div>
                  <p className="font-medium text-ink text-sm leading-tight">{f.name}</p>
                  <p className="text-xs text-muted mt-1">Age {f.age}</p>
                  <p className="text-xs text-subtle mt-2">Last: {f.lastTest}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Orders */}
          <div className="card p-7">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl text-ink">Recent orders</h2>
              <Link href="#" className="text-sm text-brand hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-border">
              {MOCK_ORDERS.map((o) => (
                <div key={o.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-muted">#{o.id} · {o.date}</p>
                    <p className="font-medium text-ink mt-0.5">{o.name}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full inline-flex items-center gap-1.5 ${
                        o.status === "Report ready"
                          ? "bg-success/15 text-success"
                          : "bg-accent-soft text-ink"
                      }`}
                    >
                      {o.status === "Report ready" ? <HiOutlineCheckCircle /> : <HiOutlineClock />}
                      {o.status}
                    </span>
                    <p className="font-display text-lg text-ink min-w-[60px] text-right">₹{o.amount}</p>
                    {o.status === "Report ready" && (
                      <button className="btn-ghost text-xs px-3 py-2">
                        <HiOutlineDownload />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
