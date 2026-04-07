"use client";

import { useState } from "react";
import Link from "next/link";
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi";

const FAQS: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "Booking & Home Collection",
    items: [
      {
        q: "How do I book a home sample collection?",
        a: "Choose your test or package, click 'Book Home Collection', and pick a 30-minute slot. A trained phlebotomist will arrive at your address. Free above ₹499.",
      },
      {
        q: "What areas do you cover for home collection?",
        a: "We cover 92 cities across India with 800+ centres. Use 'Find a Centre' to check coverage in your pincode.",
      },
      {
        q: "Can I cancel or reschedule my booking?",
        a: "Yes — you can reschedule or cancel free of charge any time before the phlebotomist is dispatched. Use the dashboard or call 1800-100-2000.",
      },
      {
        q: "What is the home collection charge?",
        a: "Home collection is FREE for orders above ₹499. Below that, a flat ₹100 visit charge applies.",
      },
    ],
  },
  {
    category: "Reports & Results",
    items: [
      {
        q: "When will I get my report?",
        a: "Most routine tests are reported within 24 hours of sample collection. Some specialised tests like cultures or biopsies may take 2–5 days. Each test page shows the report turnaround time.",
      },
      {
        q: "How can I download my report?",
        a: "Visit the 'Download Report' page and enter your Lab ID + PIN (sent via SMS). Reports also arrive on email and WhatsApp automatically.",
      },
      {
        q: "What if I lost my Lab ID or PIN?",
        a: "Click 'Resend PIN' on the download page. We'll send it instantly to your registered mobile number.",
      },
      {
        q: "Are reports verified by a doctor?",
        a: "Yes. Every report is reviewed and digitally signed by an MD-qualified senior pathologist before release.",
      },
    ],
  },
  {
    category: "Tests & Packages",
    items: [
      {
        q: "How are your packages curated?",
        a: "Each package is built around real screening guidelines (ICMR, WHO, AHA) — not inflated parameter counts. Senior pathologists review every panel quarterly.",
      },
      {
        q: "Do I need fasting for blood tests?",
        a: "It depends on the test. Lipid Profile, Glucose, LFT and KFT typically require 8–12 hours fasting. The test detail page will clearly state if fasting is required.",
      },
      {
        q: "Can I add multiple tests to one booking?",
        a: "Yes — add as many tests or packages to your cart as you need. We'll collect all samples in a single visit.",
      },
    ],
  },
  {
    category: "Payment & Pricing",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "UPI, all major credit/debit cards, net banking, and Cash on Delivery (pay the phlebotomist at collection). All online payments are PCI-DSS secured.",
      },
      {
        q: "Are there any hidden charges?",
        a: "No. The price you see at checkout is the final price. No taxes, no service fees, no hidden anything.",
      },
      {
        q: "Do you offer EMI?",
        a: "For bookings above ₹3,000, we offer 3-month no-cost EMI on major credit cards.",
      },
    ],
  },
  {
    category: "Quality & Accreditation",
    items: [
      {
        q: "Are your labs accredited?",
        a: "Yes — all 14 reference labs are NABL accredited (ISO 15189) and CAP accredited (College of American Pathologists). Both audits are annual.",
      },
      {
        q: "How do you ensure sample quality?",
        a: "Every sample passes through a 50-checkpoint quality protocol — temperature-controlled cold chain, dual technician verification, internal quality controls every 4 hours, and senior pathologist review.",
      },
    ],
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Patient support</p>
            <h1 className="display-h1">
              Frequently asked<br />
              <span className="text-brand">questions</span>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            Can't find what you're looking for? Our support team is on call
            24×7 at <a href="tel:18001002000" className="text-brand font-medium">1800-100-2000</a>.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="space-y-fluid-lg">
          {FAQS.map((cat, ci) => (
            <div key={ci}>
              <p className="section-eyebrow mb-4">{cat.category}</p>
              <div className="space-y-2">
                {cat.items.map((item, i) => {
                  const id = `${ci}-${i}`;
                  const isOpen = open === id;
                  return (
                    <div key={id} className="card overflow-hidden">
                      <button
                        onClick={() => setOpen(isOpen ? null : id)}
                        className="w-full text-left p-6 flex items-start justify-between gap-6 hover:bg-elevated transition"
                      >
                        <span className="font-display text-xl text-ink leading-snug">
                          {item.q}
                        </span>
                        <span className={`shrink-0 mt-1 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-brand text-brand-ink rotate-180" : "bg-brand-soft text-brand-deep"}`}>
                          {isOpen ? <HiOutlineMinus /> : <HiOutlinePlus />}
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 text-muted leading-relaxed max-w-3xl">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-fluid-xl card p-7 lg:p-9 bg-brand-soft border-0 text-center">
          <p className="section-eyebrow justify-center mb-3">Still stuck?</p>
          <h2 className="font-display text-3xl text-ink mb-3">We're a phone call away.</h2>
          <p className="text-muted mb-6 max-w-lg mx-auto">
            Talk to a real human about your test, report or booking — 24×7,
            free of cost.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <a href="tel:18001002000" className="btn-primary">📞 Call 1800-100-2000</a>
            <Link href="/enquiry" className="btn-ghost">Send a message</Link>
          </div>
        </div>
      </section>
    </>
  );
}
