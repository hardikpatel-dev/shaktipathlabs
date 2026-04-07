"use client";

import { useState } from "react";
import { AppMockup } from "@/components/app-mockup";
import { toast } from "@/lib/toast-store";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import {
  HiOutlineDeviceMobile,
  HiOutlineDocumentDownload,
  HiOutlineCloudUpload,
  HiOutlineChartBar,
} from "react-icons/hi";

export function DownloadApp() {
  const [phone, setPhone] = useState("");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-soft via-elevated to-accent-soft border-y border-border">
      <div className="container-x">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Content */}
          <div className="lg:col-span-7 py-fluid-lg lg:py-fluid-xl pr-0 lg:pr-8">
            <p className="section-eyebrow mb-3">Mobile app</p>
            <h2 className="font-display font-bold text-fluid-2xl leading-[1.05] text-ink mb-4">
              Track your health<br />
              <span className="text-brand">on the go.</span>
            </h2>
            <p className="text-muted leading-relaxed mb-7 max-w-lg">
              Book tests, access reports, upload prescriptions, and track your
              health trends — anytime, anywhere. Available on iOS & Android.
            </p>

            {/* Feature pills */}
            <div className="grid sm:grid-cols-2 gap-3 mb-7">
              {[
                { Icon: HiOutlineDocumentDownload, label: "Download all reports" },
                { Icon: HiOutlineCloudUpload, label: "Upload prescriptions" },
                { Icon: HiOutlineChartBar, label: "Track health trends" },
                { Icon: HiOutlineDeviceMobile, label: "Book in 60 seconds" },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="w-8 h-8 rounded-md bg-brand/10 text-brand flex items-center justify-center">
                    <Icon className="text-base" />
                  </span>
                  {label}
                </div>
              ))}
            </div>

            {/* SMS link form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (phone.length >= 10) {
                  toast.success("Link sent", `App download link sent to ${phone}`);
                  setPhone("");
                } else {
                  toast.error("Invalid number", "Enter a valid 10-digit mobile");
                }
              }}
              className="flex flex-col sm:flex-row gap-3 mb-5 max-w-md"
            >
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                maxLength={10}
                placeholder="98XXXXXXXX"
                className="flex-1 input"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Send Link
              </button>
            </form>

            {/* Store badges */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-ink text-white rounded-md px-5 py-3 hover:bg-brand transition"
              >
                <FaApple className="text-3xl" />
                <div className="text-left">
                  <p className="text-[10px] opacity-80">Download on the</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-ink text-white rounded-md px-5 py-3 hover:bg-brand transition"
              >
                <FaGooglePlay className="text-2xl" />
                <div className="text-left">
                  <p className="text-[10px] opacity-80">Get it on</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </a>
            </div>
          </div>

          {/* Phone visual — custom in-app SVG mockup, theme-aware */}
          <div className="lg:col-span-5 relative h-full min-h-[560px] hidden lg:flex items-center justify-center py-fluid-lg">
            {/* Soft glow behind device */}
            <div
              aria-hidden
              className="absolute w-64 h-64 rounded-full bg-brand/20 blur-3xl"
            />

            {/* Phone bezel */}
            <div className="relative w-[280px] rounded-[2.5rem] bg-ink p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0_/0.45)] rotate-[3deg] hover:rotate-0 transition-transform duration-500">
              {/* Inner screen */}
              <div className="relative rounded-[2rem] overflow-hidden bg-bg">
                {/* Notch */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-ink z-20" />
                {/* Screen content */}
                <AppMockup className="w-full h-auto block" />
              </div>
              {/* Side button hint */}
              <div className="absolute -left-1 top-24 w-1 h-12 rounded-l bg-ink/80" />
              <div className="absolute -right-1 top-32 w-1 h-16 rounded-r bg-ink/80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
