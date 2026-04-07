"use client";

import { useState } from "react";
import { toast } from "@/lib/toast-store";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineCheckCircle } from "react-icons/hi";

const TYPES = ["General enquiry", "Corporate wellness", "Doctor partnership", "Franchise", "Press / Media"];

export default function EnquiryPage() {
  const [done, setDone] = useState(false);
  const [data, setData] = useState({
    type: TYPES[0],
    name: "",
    email: "",
    phone: "",
    org: "",
    message: "",
  });

  if (done) {
    return (
      <section className="container-x py-fluid-xl text-center max-w-xl mx-auto">
        <HiOutlineCheckCircle className="text-6xl text-brand mx-auto mb-4" />
        <h1 className="display-h1 mb-4">We'll be in touch.</h1>
        <p className="text-muted">A specialist will respond within 1 working day.</p>
      </section>
    );
  }

  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Talk to us</p>
            <h1 className="display-h1">
              Have a question?<br />
              <em className="text-brand not-italic">We're listening.</em>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            Whether you need pricing for 500 employees, a doctor referral
            account, or just want to chat about a test — drop us a line.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="grid lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Enquiry sent");
              setDone(true);
            }}
            className="lg:col-span-8 card p-7 lg:p-9"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Enquiry type</label>
                <div className="flex flex-wrap gap-2">
                  {TYPES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setData({ ...data, type: t })}
                      className={`chip ${data.type === t ? "border-brand bg-brand text-brand-ink" : ""}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Full name</label>
                <input required className="input" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Organisation (optional)</label>
                <input className="input" value={data.org} onChange={(e) => setData({ ...data, org: e.target.value })} />
              </div>
              <div>
                <label className="label">Email</label>
                <input required type="email" className="input" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
              </div>
              <div>
                <label className="label">Mobile</label>
                <input required type="tel" className="input" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Tell us more</label>
                <textarea required rows={5} className="input" value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} placeholder="What can we help you with?" />
              </div>
            </div>
            <button className="btn-primary mt-6">Send enquiry →</button>
          </form>

          <aside className="lg:col-span-4 space-y-4">
            <div className="card p-6">
              <HiOutlinePhone className="text-2xl text-brand mb-3" />
              <p className="text-xs uppercase tracking-wider text-subtle mb-1">Call us 24×7</p>
              <a href="tel:18001002000" className="font-display text-2xl text-ink hover:text-brand">1800-100-2000</a>
            </div>
            <div className="card p-6">
              <HiOutlineMail className="text-2xl text-brand mb-3" />
              <p className="text-xs uppercase tracking-wider text-subtle mb-1">Email</p>
              <a href="mailto:care@shaktipathlabs.in" className="font-display text-xl text-ink hover:text-brand">care@shaktipathlabs.in</a>
            </div>
            <div className="card p-6">
              <HiOutlineLocationMarker className="text-2xl text-brand mb-3" />
              <p className="text-xs uppercase tracking-wider text-subtle mb-1">HQ</p>
              <p className="font-display text-lg text-ink leading-snug">Lanka, Varanasi<br />Uttar Pradesh 221005</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
