"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-store";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/lib/toast-store";
import { CITIES } from "@/data/tests";
import {
  HiOutlineCreditCard,
  HiOutlineCash,
  HiOutlineDeviceMobile,
  HiOutlineLockClosed,
  HiOutlineCloudUpload,
  HiOutlineUsers,
} from "react-icons/hi";

type PaymentMethod = "upi" | "card" | "cod";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, savings, clear } = useCart();
  const { user } = useAuth();
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [processing, setProcessing] = useState(false);
  const [data, setData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    city: "Varanasi",
    address: "",
    upi: "",
    card: "",
    expiry: "",
    cvv: "",
    forWhom: "self" as "self" | "family",
    familyMember: "",
  });
  const [prescription, setPrescription] = useState<File | null>(null);

  if (items.length === 0 && !processing) {
    return (
      <section className="container-x py-fluid-xl text-center">
        <h1 className="display-h1 mb-4">Cart is empty.</h1>
        <button onClick={() => router.push("/packages")} className="btn-primary">
          Browse packages
        </button>
      </section>
    );
  }

  const set = (k: string, v: string) => setData((d) => ({ ...d, [k]: v }));

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    // Mock payment gateway delay
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Payment successful", `₹${total()} charged via ${method.toUpperCase()}`);
    clear();
    router.push("/checkout/success");
  };

  return (
    <section className="container-x py-fluid-lg">
      <p className="section-eyebrow mb-3">Final step</p>
      <h1 className="display-h1 mb-fluid-md">Checkout</h1>

      <form onSubmit={handlePay} className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Who is this for */}
          <div className="card p-7 lg:p-9">
            <h2 className="font-display text-2xl text-ink mb-2">Who is this booking for?</h2>
            <p className="text-sm text-muted mb-5">Add a family member to track their reports separately.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { id: "self" as const, label: "For myself", desc: "Use my profile" },
                { id: "family" as const, label: "For a family member", desc: "Add their name" },
              ].map(({ id, label, desc }) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => setData({ ...data, forWhom: id })}
                  className={`p-5 rounded-md border text-left transition flex items-start gap-3
                    ${data.forWhom === id ? "border-brand bg-brand-soft" : "border-border hover:border-brand/50"}`}
                >
                  <HiOutlineUsers className={`text-2xl mt-0.5 ${data.forWhom === id ? "text-brand-deep" : "text-muted"}`} />
                  <div>
                    <p className="font-medium text-ink">{label}</p>
                    <p className="text-xs text-muted">{desc}</p>
                  </div>
                </button>
              ))}
            </div>
            {data.forWhom === "family" && (
              <div className="mt-4 animate-fade-up">
                <label className="label">Family member's name & relation</label>
                <input
                  className="input"
                  placeholder="e.g. Ramesh (Father)"
                  value={data.familyMember}
                  onChange={(e) => set("familyMember", e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Prescription upload */}
          <div className="card p-7 lg:p-9">
            <h2 className="font-display text-2xl text-ink mb-2">Prescription (optional)</h2>
            <p className="text-sm text-muted mb-5">
              Upload a doctor's prescription if you have one. We'll match it with your tests.
            </p>
            <label className="block border-2 border-dashed border-border rounded-md p-7 text-center cursor-pointer hover:border-brand hover:bg-brand-soft/20 transition">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setPrescription(e.target.files?.[0] || null)}
                className="hidden"
              />
              <HiOutlineCloudUpload className="text-4xl text-brand mx-auto mb-3" />
              {prescription ? (
                <>
                  <p className="text-ink font-medium">{prescription.name}</p>
                  <p className="text-xs text-muted mt-1">{(prescription.size / 1024).toFixed(0)} KB · click to change</p>
                </>
              ) : (
                <>
                  <p className="text-ink font-medium">Drop or click to upload</p>
                  <p className="text-xs text-muted mt-1">PDF, JPG, PNG · Max 10 MB</p>
                </>
              )}
            </label>
          </div>

          {/* Contact + address */}
          <div className="card p-7 lg:p-9">
            <h2 className="font-display text-2xl text-ink mb-5">Contact & address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full name</label>
                <input required className="input" value={data.name} onChange={(e) => set("name", e.target.value)} />
              </div>
              <div>
                <label className="label">Mobile</label>
                <input required type="tel" className="input" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Email</label>
                <input required type="email" className="input" value={data.email} onChange={(e) => set("email", e.target.value)} />
              </div>
              <div>
                <label className="label">City</label>
                <select className="input" value={data.city} onChange={(e) => set("city", e.target.value)}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label">Collection address</label>
                <textarea required rows={3} className="input" value={data.address} onChange={(e) => set("address", e.target.value)} placeholder="House, street, locality, pincode" />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="card p-7 lg:p-9">
            <h2 className="font-display text-2xl text-ink mb-5">Payment method</h2>
            <div className="grid sm:grid-cols-3 gap-3 mb-6">
              {[
                { id: "upi" as const, label: "UPI", icon: HiOutlineDeviceMobile },
                { id: "card" as const, label: "Card", icon: HiOutlineCreditCard },
                { id: "cod" as const, label: "Pay at home", icon: HiOutlineCash },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => setMethod(id)}
                  className={`p-5 rounded-md border text-left transition flex items-center gap-3
                    ${method === id ? "border-brand bg-brand-soft" : "border-border hover:border-brand/50"}`}
                >
                  <Icon className={`text-2xl ${method === id ? "text-brand-deep" : "text-muted"}`} />
                  <span className="font-medium text-ink">{label}</span>
                </button>
              ))}
            </div>

            {method === "upi" && (
              <div>
                <label className="label">UPI ID</label>
                <input className="input" placeholder="yourname@upi" value={data.upi} onChange={(e) => set("upi", e.target.value)} required />
              </div>
            )}
            {method === "card" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="label">Card number</label>
                  <input className="input" placeholder="0000 0000 0000 0000" value={data.card} onChange={(e) => set("card", e.target.value)} required />
                </div>
                <div>
                  <label className="label">Expiry</label>
                  <input className="input" placeholder="MM/YY" value={data.expiry} onChange={(e) => set("expiry", e.target.value)} required />
                </div>
                <div>
                  <label className="label">CVV</label>
                  <input className="input" placeholder="•••" type="password" value={data.cvv} onChange={(e) => set("cvv", e.target.value)} required />
                </div>
              </div>
            )}
            {method === "cod" && (
              <p className="text-sm text-muted bg-elevated p-4 rounded-md">
                Pay cash to the phlebotomist at the time of sample collection.
                A receipt will be issued instantly.
              </p>
            )}

            <p className="flex items-center gap-2 text-xs text-muted mt-5">
              <HiOutlineLockClosed /> 256-bit SSL secured · PCI DSS compliant
            </p>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 card p-7">
            <h2 className="font-display text-2xl text-ink mb-5">Order summary</h2>
            <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <div className="flex-1 min-w-0">
                    <p className="text-ink font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted">Qty {item.qty}</p>
                  </div>
                  <span className="text-ink whitespace-nowrap">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span><span className="text-ink">₹{total() + savings()}</span>
              </div>
              <div className="flex justify-between text-success">
                <span>Discount</span><span>− ₹{savings()}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Home collection</span><span className="text-success">FREE</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-end justify-between">
              <span className="text-sm text-muted">Total payable</span>
              <span className="font-display text-3xl text-ink">₹{total()}</span>
            </div>
            <button
              type="submit"
              disabled={processing}
              className="btn-primary w-full mt-6 text-base"
            >
              {processing ? "Processing…" : `Pay ₹${total()}`}
            </button>
          </div>
        </aside>
      </form>
    </section>
  );
}
