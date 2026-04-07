"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/lib/toast-store";
import { Logo } from "@/components/logo";
import { BrandDrop } from "@/components/brand-drop";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [data, setData] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signup(data);
    setLoading(false);
    if (res.ok) {
      toast.success("Account created");
      router.push("/dashboard");
    } else {
      toast.error("Signup failed", res.error);
    }
  };

  return (
    <section className="min-h-[calc(100svh-76px)] lg:min-h-[calc(100svh-110px)] grid lg:grid-cols-2 items-stretch">
      <div className="hidden lg:flex bg-brand-deep text-brand-ink p-fluid-xl flex-col justify-between relative overflow-hidden">
        {/* Giant brand drop watermark */}
        <div aria-hidden className="absolute -left-20 -top-20 opacity-[0.08] pointer-events-none rotate-12">
          <BrandDrop variant="solid" size={520} silhouette />
        </div>
        <div aria-hidden className="absolute -left-32 -bottom-32 w-[500px] h-[500px] rounded-full border border-brand-ink/10" />
        <div aria-hidden className="absolute -left-32 -bottom-32 w-[700px] h-[700px] rounded-full border border-brand-ink/5" />
        <Logo />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">· Join 2 million Indians</p>
          <h1 className="font-display text-fluid-3xl leading-[1.05] mb-5">
            Health insights<br />
            <em className="text-accent not-italic">that compound</em><br />over years.
          </h1>
          <p className="text-brand-ink/70 max-w-md">
            Every test you book builds your personal health graph — see trends,
            track improvements, share with any doctor.
          </p>
        </div>
        <p className="text-xs text-brand-ink/50 relative">© Shaktipathlabs</p>
      </div>

      <div className="flex items-center justify-center p-fluid-md sm:p-fluid-lg">
        <form onSubmit={handle} className="w-full max-w-md">
          <p className="section-eyebrow mb-3">Create account</p>
          <h2 className="display-h2 mb-2">Get started, free.</h2>
          <p className="text-muted mb-8">Already a member? <Link href="/login" className="text-brand font-medium hover:underline">Sign in</Link></p>

          <div className="space-y-4">
            <div>
              <label className="label">Full name</label>
              <input required className="input" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} placeholder="Your name" />
            </div>
            <div>
              <label className="label">Email</label>
              <input required type="email" className="input" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="you@email.com" />
            </div>
            <div>
              <label className="label">Mobile</label>
              <input required type="tel" className="input" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} placeholder="98XXXXXXXX" />
            </div>
            <div>
              <label className="label">Password (6+ chars)</label>
              <input required type="password" minLength={6} className="input" value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} placeholder="••••••••" />
            </div>
          </div>

          <button disabled={loading} className="btn-primary w-full mt-6 text-base">
            {loading ? "Creating account…" : "Create account →"}
          </button>

          <p className="text-xs text-muted mt-4 text-center">
            By signing up you agree to our <Link href="/legal/terms" className="text-brand hover:underline">Terms</Link> and <Link href="/legal/privacy" className="text-brand hover:underline">Privacy Policy</Link>.
          </p>
        </form>
      </div>
    </section>
  );
}
