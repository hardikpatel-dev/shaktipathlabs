"use client";

import { useState } from "react";
import { toast } from "@/lib/toast-store";
import {
  HiOutlineDocumentDownload,
  HiOutlineLockClosed,
  HiOutlineIdentification,
  HiOutlineMail,
  HiOutlineDeviceMobile,
} from "react-icons/hi";

export default function ReportPage() {
  const [labId, setLabId] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    if (!labId || !pin) {
      toast.error("Missing details", "Lab ID and PIN are required");
      return;
    }
    toast.success("Report sent", "Check your registered email");
  };

  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Instant access · 24×7</p>
            <h1 className="display-h1">
              Download<br />
              <em className="text-brand not-italic">your report</em>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            Enter your Lab ID and PIN from your booking SMS. Reports are
            available within 24 hours of sample collection.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="grid lg:grid-cols-12 gap-8">
          <form onSubmit={handle} className="lg:col-span-7 card p-7 lg:p-9">
            <div className="space-y-5">
              <div>
                <label className="label">Lab ID / Visit ID</label>
                <div className="relative">
                  <HiOutlineIdentification className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
                  <input
                    value={labId}
                    onChange={(e) => setLabId(e.target.value)}
                    placeholder="e.g. SHK-2025-987654"
                    className="input pl-12"
                  />
                </div>
              </div>
              <div>
                <label className="label">PIN (sent on SMS)</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="6-digit PIN"
                    className="input pl-12"
                  />
                </div>
              </div>
            </div>

            <button disabled={loading} className="btn-primary w-full mt-6 text-base">
              {loading ? "Verifying…" : "Download Report"} <HiOutlineDocumentDownload />
            </button>

            <div className="mt-7 pt-7 border-t border-border">
              <p className="text-xs uppercase tracking-wider text-subtle mb-3">Other ways to receive</p>
              <div className="flex gap-3">
                <button type="button" className="btn-ghost flex-1 text-sm">
                  <HiOutlineMail /> Email me
                </button>
                <button type="button" className="btn-ghost flex-1 text-sm">
                  <HiOutlineDeviceMobile /> WhatsApp
                </button>
              </div>
            </div>
          </form>

          <aside className="lg:col-span-5 space-y-4">
            <div className="card p-6">
              <p className="section-eyebrow mb-3">Lost your PIN?</p>
              <p className="text-sm text-muted mb-4">
                We can resend it to your registered mobile number instantly.
              </p>
              <button className="btn-ghost text-sm">Resend PIN →</button>
            </div>
            <div className="card p-6">
              <p className="section-eyebrow mb-3">Need help?</p>
              <p className="text-sm text-muted mb-4">
                Our patient support team is on call 24×7.
              </p>
              <a href="tel:18001002000" className="text-brand font-medium">📞 1800-100-2000</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
