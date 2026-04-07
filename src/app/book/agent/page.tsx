"use client";

import { useState } from "react";
import { CITIES } from "@/data/tests";
import { toast } from "@/lib/toast-store";
import { HiOutlineUserCircle, HiOutlineCheckCircle } from "react-icons/hi";

export default function BookAgentPage() {
  const [done, setDone] = useState(false);
  const [data, setData] = useState({ name: "", phone: "", city: "Varanasi", purpose: "" });

  if (done) {
    return (
      <section className="container-x py-fluid-xl text-center max-w-xl mx-auto">
        <HiOutlineCheckCircle className="text-6xl text-brand mx-auto mb-4" />
        <h1 className="display-h1 mb-4">Request received.</h1>
        <p className="text-muted">An agent will call {data.phone} within 30 minutes.</p>
      </section>
    );
  }

  return (
    <section className="container-x py-fluid-lg">
      <div className="max-w-2xl">
        <p className="section-eyebrow mb-3">Talk to a real human</p>
        <h1 className="display-h1 mb-4">Request a phlebotomist callback.</h1>
        <p className="text-muted mb-fluid-md">
          Tell us what you need. A trained agent will call you within 30 minutes
          to confirm tests, slot, and address. No payment required upfront.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Request received");
          setDone(true);
        }}
        className="card p-7 lg:p-9 max-w-2xl"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-brand-soft text-brand-deep flex items-center justify-center">
              <HiOutlineUserCircle className="text-2xl" />
            </div>
            <div>
              <p className="font-display text-xl text-ink">Free callback</p>
              <p className="text-xs text-muted">No spam, no obligations</p>
            </div>
          </div>
          <div>
            <label className="label">Your name</label>
            <input required className="input" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Mobile</label>
            <input required type="tel" className="input" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">City</label>
            <select className="input" value={data.city} onChange={(e) => setData({ ...data, city: e.target.value })}>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label">What do you need?</label>
            <textarea rows={3} className="input" value={data.purpose} onChange={(e) => setData({ ...data, purpose: e.target.value })} placeholder="Tell us about the tests or health concern..." />
          </div>
        </div>
        <button className="btn-primary mt-6 w-full sm:w-auto">Request callback →</button>
      </form>
    </section>
  );
}
