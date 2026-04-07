"use client";

import { useState } from "react";
import Link from "next/link";
import { CITIES } from "@/data/tests";
import { toast } from "@/lib/toast-store";
import {
  HiOutlineHome,
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineCheckCircle,
} from "react-icons/hi";

export default function HomeCollectionPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Varanasi",
    address: "",
    date: "",
    slot: "",
    notes: "",
  });
  const [done, setDone] = useState(false);

  const set = (k: string, v: string) => setData((d) => ({ ...d, [k]: v }));

  const slots = [
    "06:00 – 06:30",
    "06:30 – 07:00",
    "07:00 – 07:30",
    "07:30 – 08:00",
    "08:00 – 08:30",
    "08:30 – 09:00",
    "09:00 – 09:30",
  ];

  if (done) {
    return (
      <section className="container-x py-fluid-xl">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-brand-soft flex items-center justify-center text-brand-deep text-4xl mb-6">
            <HiOutlineCheckCircle />
          </div>
          <p className="section-eyebrow justify-center mb-3">Booking confirmed</p>
          <h1 className="display-h1 mb-4">See you soon, {data.name.split(" ")[0]}.</h1>
          <p className="text-muted mb-8 text-lg">
            A trained phlebotomist will arrive at your address on{" "}
            <strong className="text-ink">{data.date}</strong> between{" "}
            <strong className="text-ink">{data.slot}</strong>. We'll send a
            confirmation on WhatsApp at <strong className="text-ink">{data.phone}</strong>.
          </p>
          <Link href="/" className="btn-primary">Back to home</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Free above ₹499 · 92 cities</p>
            <h1 className="display-h1">
              Home sample<br />
              <em className="text-brand not-italic">collection,</em> at your door.
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            A certified, ID-verified phlebotomist arrives at your doorstep.
            Cold-chain transport. Reports in 24 hours. No hidden charges, ever.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-8">
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition
                      ${step >= s ? "bg-brand text-brand-ink" : "bg-elevated text-subtle border border-border"}`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div className={`flex-1 h-px ${step > s ? "bg-brand" : "bg-border"}`} />
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step < 3) {
                  setStep(step + 1);
                } else {
                  toast.success("Booked!", "Phlebotomist confirmed");
                  setDone(true);
                }
              }}
              className="card p-7 lg:p-9"
            >
              {step === 1 && (
                <>
                  <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-1">Step 1 of 3</p>
                  <h2 className="font-display text-3xl text-ink mb-6">Tell us about you</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="label">Full name</label>
                      <input required className="input" value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="label">Mobile number</label>
                      <input required type="tel" className="input" value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="98XXXXXXXX" />
                    </div>
                    <div>
                      <label className="label">Email</label>
                      <input required type="email" className="input" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-1">Step 2 of 3</p>
                  <h2 className="font-display text-3xl text-ink mb-6">Where to come</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">City</label>
                      <select className="input" value={data.city} onChange={(e) => set("city", e.target.value)}>
                        {CITIES.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label">Full address</label>
                      <textarea required rows={3} className="input" value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="House, street, locality, landmark, pincode" />
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-1">Step 3 of 3</p>
                  <h2 className="font-display text-3xl text-ink mb-6">Pick a time</h2>
                  <div>
                    <label className="label">Date</label>
                    <input required type="date" className="input" value={data.date} onChange={(e) => set("date", e.target.value)} />
                  </div>
                  <p className="label mt-5">Available slots</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {slots.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => set("slot", s)}
                        className={`px-4 py-3 rounded-md border text-sm font-medium transition
                          ${data.slot === s
                            ? "border-brand bg-brand text-brand-ink"
                            : "border-border hover:border-brand text-ink"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="mt-5">
                    <label className="label">Notes (optional)</label>
                    <textarea rows={2} className="input" value={data.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Any specific instructions?" />
                  </div>
                </>
              )}

              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <button
                  type="button"
                  onClick={() => setStep(Math.max(1, step - 1))}
                  className="btn-ghost"
                  disabled={step === 1}
                >
                  ← Back
                </button>
                <button type="submit" className="btn-primary">
                  {step === 3 ? "Confirm booking" : "Continue →"}
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar reassurance */}
          <aside className="lg:col-span-4 space-y-4">
            {[
              { icon: HiOutlineHome, title: "Doorstep service", body: "Trained phlebotomist with ID badge" },
              { icon: HiOutlineClock, title: "On-time guarantee", body: "We arrive in your slot or it's free" },
              { icon: HiOutlineShieldCheck, title: "Cold-chain transport", body: "Sample integrity end to end" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-5 flex items-start gap-4">
                <Icon className="text-2xl text-brand mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-ink">{title}</p>
                  <p className="text-sm text-muted mt-0.5">{body}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
