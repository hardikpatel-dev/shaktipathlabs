import Link from "next/link";
import { HiOutlineCheckCircle } from "react-icons/hi";

export default function CheckoutSuccessPage() {
  return (
    <section className="container-x py-fluid-xl">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-brand-soft flex items-center justify-center text-brand-deep text-5xl mb-6 animate-fade-up">
          <HiOutlineCheckCircle />
        </div>
        <p className="section-eyebrow justify-center mb-3">Payment confirmed</p>
        <h1 className="display-h1 mb-4">Thank you. We're on it.</h1>
        <p className="text-muted text-lg mb-2">
          Your order <span className="font-mono text-ink">#SHK{Math.floor(Math.random() * 90000 + 10000)}</span> is confirmed.
        </p>
        <p className="text-muted mb-10">
          A confirmation has been sent to your email and WhatsApp. Our team
          will reach out to schedule your home collection.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/dashboard" className="btn-primary">View dashboard</Link>
          <Link href="/" className="btn-ghost">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
