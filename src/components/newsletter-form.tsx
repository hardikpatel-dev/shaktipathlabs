"use client";

import { useState } from "react";
import { toast } from "@/lib/toast-store";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  return (
    <form
      className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        if (!email) return;
        toast.success("Subscribed", "We'll see you Sunday morning");
        setEmail("");
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 rounded-full bg-brand-ink/10 border border-brand-ink/20 px-5 py-3.5
                   text-brand-ink placeholder:text-brand-ink/50 focus:outline-none
                   focus:border-accent"
      />
      <button className="rounded-full bg-accent text-brand-deep px-6 py-3.5 font-medium hover:bg-brand-ink hover:text-brand-deep transition whitespace-nowrap">
        Subscribe
      </button>
    </form>
  );
}
