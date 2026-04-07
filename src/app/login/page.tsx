"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/lib/toast-store";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { Logo } from "@/components/logo";
import { BrandDrop } from "@/components/brand-drop";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome back");
      router.push("/dashboard");
    } else {
      toast.error("Login failed", res.error);
    }
  };

  return (
    <section className="min-h-[calc(100svh-76px)] lg:min-h-[calc(100svh-110px)] grid lg:grid-cols-2 items-stretch">
      {/* Editorial left panel */}
      <div className="hidden lg:flex bg-brand-deep text-brand-ink p-fluid-xl flex-col justify-between relative overflow-hidden">
        {/* Giant brand drop watermark filling the panel */}
        <div aria-hidden className="absolute -right-20 -bottom-20 opacity-[0.08] pointer-events-none">
          <BrandDrop variant="solid" size={520} silhouette />
        </div>
        <div aria-hidden className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full border border-brand-ink/10" />
        <div aria-hidden className="absolute -right-32 -top-32 w-[700px] h-[700px] rounded-full border border-brand-ink/5" />
        <Logo />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">· Welcome back</p>
          <h1 className="font-display text-fluid-3xl leading-[1.05] mb-5">
            Your reports.<br />
            <em className="text-accent not-italic">Your timeline.</em><br />
            One login.
          </h1>
          <p className="text-brand-ink/70 max-w-md">
            Access your full diagnostic history, track trends across years, and
            share reports with any doctor in one click.
          </p>
        </div>
        <p className="text-xs text-brand-ink/50 relative">© Shaktipathlabs 1998–{new Date().getFullYear()}</p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-fluid-md sm:p-fluid-lg">
        <form onSubmit={handle} className="w-full max-w-md">
          <p className="section-eyebrow mb-3">Sign in</p>
          <h2 className="display-h2 mb-2">Welcome back.</h2>
          <p className="text-muted mb-8">Don't have an account? <Link href="/signup" className="text-brand font-medium hover:underline">Create one</Link></p>

          <div className="space-y-4">
            <div className="relative">
              <HiOutlineMail className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input
                type="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="input pl-12" placeholder="Email"
              />
            </div>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input
                type="password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="input pl-12" placeholder="Password"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted">
                <input type="checkbox" className="accent-brand" /> Remember me
              </label>
              <Link href="#" className="text-brand hover:underline">Forgot password?</Link>
            </div>
          </div>

          <button disabled={loading} className="btn-primary w-full mt-6 text-base">
            {loading ? "Signing in…" : "Sign in →"}
          </button>

          <div className="my-7 flex items-center gap-4 text-xs text-subtle">
            <div className="flex-1 h-px bg-border" />
            OR
            <div className="flex-1 h-px bg-border" />
          </div>
          <button type="button" className="btn-ghost w-full">Continue with Google</button>
        </form>
      </div>
    </section>
  );
}
