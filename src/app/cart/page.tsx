"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { TESTS } from "@/data/tests";
import { toast } from "@/lib/toast-store";
import { CategoryIcon } from "@/components/category-icon";
import { BrandDrop } from "@/components/brand-drop";
import {
  HiOutlineTrash,
  HiArrowRight,
  HiOutlineShoppingBag,
  HiOutlineShieldCheck,
  HiOutlineTruck,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineTag,
  HiOutlineHeart,
  HiOutlineMinusSm,
  HiOutlinePlusSm,
  HiOutlineLockClosed,
  HiOutlinePhone,
  HiOutlineCloudUpload,
  HiPlus,
} from "react-icons/hi";

// Mock coupons — in production these come from /api/coupons
const COUPONS: Record<string, { off: number; min: number; label: string }> = {
  SHAKTI200: { off: 200, min: 999, label: "₹200 off above ₹999" },
  FIRST10: { off: 0.1, min: 0, label: "10% off (max ₹500)" },
  HEALTH50: { off: 50, min: 299, label: "₹50 off above ₹299" },
};

export default function CartPage() {
  const hydrated = useHydrated();
  const { items, remove, setQty, total, savings, count } = useCart();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [savedItems, setSavedItems] = useState<string[]>([]);

  const subtotal = total();
  const itemSavings = savings();

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0;
    const c = COUPONS[appliedCoupon];
    if (!c) return 0;
    if (subtotal < c.min) return 0;
    return c.off > 1 ? c.off : Math.min(500, subtotal * c.off);
  }, [appliedCoupon, subtotal]);

  const finalTotal = Math.max(0, subtotal - couponDiscount);

  // Suggested add-ons — tests not already in cart
  const suggestions = useMemo(() => {
    const ids = new Set(items.map((i) => i.id));
    return TESTS.filter((t) => t.popular && !ids.has(t.id)).slice(0, 4);
  }, [items]);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    const c = COUPONS[code];
    if (!c) {
      toast.error("Invalid code", "Try SHAKTI200, FIRST10, or HEALTH50");
      return;
    }
    if (subtotal < c.min) {
      toast.error("Order too small", `Minimum order ₹${c.min} required`);
      return;
    }
    setAppliedCoupon(code);
    toast.success("Coupon applied", c.label);
  };

  const saveForLater = (id: string) => {
    setSavedItems((s) => [...s, id]);
    remove(id);
    toast.info("Saved for later");
  };

  // ============================================================
  // SSR SKELETON — hide cart contents until Zustand persist hydrates
  // ============================================================
  if (!hydrated) {
    return (
      <>
        <CheckoutStepper step={1} />
        <section className="container-x py-fluid-lg">
          <div className="grid lg:grid-cols-12 gap-8 animate-pulse">
            <div className="lg:col-span-8 space-y-4">
              <div className="h-8 w-48 bg-elevated rounded-md" />
              <div className="h-32 bg-elevated rounded-md" />
              <div className="h-20 bg-elevated rounded-md" />
            </div>
            <div className="lg:col-span-4">
              <div className="h-80 bg-elevated rounded-md" />
            </div>
          </div>
        </section>
      </>
    );
  }

  // ============================================================
  // EMPTY STATE — no stepper, just a focused empty surface
  // ============================================================
  if (items.length === 0) {
    return (
      <>
        <section className="container-x py-fluid-xl">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <BrandDrop variant="pulse" size={120} />
            </div>
            <p className="section-eyebrow justify-center mb-3">Your cart is empty</p>
            <h1 className="display-h1 mb-4">Nothing to checkout yet.</h1>
            <p className="text-muted text-lg mb-8 max-w-lg mx-auto">
              Add a test or health package to start your order. Free home
              sample collection above ₹499.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-fluid-md">
              <Link href="/packages" className="btn-primary">
                Explore Health Packages
              </Link>
              <Link href="/tests" className="btn-ghost">
                Browse all tests
              </Link>
            </div>

            {/* Empty-state suggestions — teach the interface */}
            <div className="mt-fluid-lg pt-fluid-md border-t border-border">
              <p className="text-xs uppercase tracking-wider text-subtle mb-5">
                Most booked this week
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-left">
                {suggestions.slice(0, 4).map((t) => (
                  <Link
                    key={t.id}
                    href={`/tests/${t.slug}`}
                    className="flex items-center gap-3 p-3 rounded-md border border-border hover:border-brand hover:bg-brand-soft/30 transition group"
                  >
                    <div className="w-10 h-10 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center font-bold">
                      +
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink text-sm truncate">{t.name}</p>
                      <p className="text-xs text-muted">₹{t.price}</p>
                    </div>
                    <HiArrowRight className="text-subtle group-hover:text-brand" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  // ============================================================
  // CART WITH ITEMS
  // ============================================================
  return (
    <>
      <CheckoutStepper step={1} />

      <section className="container-x pt-fluid-md pb-fluid-md lg:pb-fluid-xl">
        {/* Header — responsive: tighter on mobile */}
        <div className="flex items-start sm:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div className="min-w-0">
            <p className="section-eyebrow mb-2">Step 1 of 3</p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-ink leading-tight">
              Your cart
              <span className="text-muted font-medium ml-2 text-xl sm:text-2xl lg:text-3xl">
                ({count()})
              </span>
            </h1>
          </div>
          <Link
            href="/tests"
            className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-md border border-border bg-surface px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-ink hover:border-brand hover:text-brand hover:bg-brand-soft/30 active:scale-[0.97] transition shrink-0"
          >
            <span className="inline-block transition-transform duration-200 ease-out group-hover:-translate-x-0.5">←</span>
            <span className="hidden sm:inline">Continue shopping</span>
            <span className="sm:hidden">Shop</span>
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* ====================================================
              LEFT — items + add-ons
              ==================================================== */}
          <div className="lg:col-span-8 space-y-fluid-md">
            {/* Items list — scrollable container so the page doesn't grow with N items */}
            <div className="relative">
              {/* Item count + scroll hint when many items */}
              {items.length > 3 && (
                <p className="text-[11px] text-muted mb-2 flex items-center gap-1.5">
                  <span className="inline-block w-1 h-1 rounded-full bg-brand" />
                  Showing all {items.length} items · scroll to see more
                </p>
              )}
              <div
                className={`space-y-2.5 pr-1 ${
                  items.length > 3
                    ? "max-h-[calc(100vh-280px)] sm:max-h-[460px] overflow-y-auto custom-scroll"
                    : ""
                }`}
              >
              {items.map((item, idx) => {
                const itemDiscount = Math.round(((item.mrp - item.price) / item.mrp) * 100);
                return (
                  <div
                    key={item.id}
                    className="card p-4 animate-fade-up
                               grid gap-3 sm:gap-4 items-center
                               grid-cols-[auto_1fr_auto]
                               sm:grid-cols-[auto_1fr_auto_auto_auto]"
                    style={{ animationDelay: `${idx * 60}ms`, animationFillMode: "both" }}
                  >
                    {/* Icon — same column on both layouts */}
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-md flex items-center justify-center shrink-0 ${
                        item.type === "package"
                          ? "bg-brand text-brand-ink"
                          : "bg-gradient-to-br from-brand-soft to-accent-soft text-brand-deep"
                      }`}
                    >
                      {item.type === "package" ? (
                        <span className="text-2xl font-display">★</span>
                      ) : (
                        <CategoryIcon
                          name={
                            TESTS.find((t) => t.id === item.id)?.category ?? "diabetes"
                          }
                          className="text-xl sm:text-2xl"
                        />
                      )}
                    </div>

                    {/* Body — name + meta */}
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-brand font-bold mb-0.5">
                        {item.type === "package" ? "Health Package" : "Pathology Test"}
                      </p>
                      <Link
                        href={`/${item.type === "package" ? "packages" : "tests"}/${item.slug}`}
                        className="font-semibold text-ink text-sm sm:text-base leading-tight hover:text-brand line-clamp-2 sm:line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {item.parameters && (
                          <span className="text-[11px] text-muted">
                            {item.parameters} param{item.parameters > 1 ? "s" : ""}
                          </span>
                        )}
                        {itemDiscount > 0 && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-success/10 text-success text-[10px] font-bold">
                            {itemDiscount}% OFF
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Remove (mobile: shown in icon-row corner) */}
                    <button
                      onClick={() => {
                        remove(item.id);
                        toast.info("Removed");
                      }}
                      className="sm:hidden w-9 h-9 rounded-md text-muted hover:text-danger hover:bg-danger/10 flex items-center justify-center transition-[color,background-color,transform] duration-150 ease-out active:scale-90 shrink-0 self-start"
                      aria-label="Remove"
                    >
                      <HiOutlineTrash className="text-lg" />
                    </button>

                    {/* Mobile footer row — qty stepper + price (full width spanning all 3 cols) */}
                    <div className="col-span-3 sm:hidden flex items-center justify-between gap-3 pt-3 border-t border-border">
                      <div className="inline-flex items-center border border-border rounded-md bg-elevated">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          className="w-9 h-9 flex items-center justify-center text-muted hover:text-brand active:scale-90 transition-transform duration-100 ease-out"
                          aria-label="Decrease"
                        >
                          <HiOutlineMinusSm />
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-ink tabular-nums">{item.qty}</span>
                        <button
                          onClick={() => setQty(item.id, item.qty + 1)}
                          className="w-9 h-9 flex items-center justify-center text-muted hover:text-brand active:scale-90 transition-transform duration-100 ease-out"
                          aria-label="Increase"
                        >
                          <HiOutlinePlusSm />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-lg text-ink leading-none">
                          ₹{item.price * item.qty}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-[11px] text-subtle line-through mt-0.5">
                            ₹{item.mrp * item.qty}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Desktop: qty stepper inline */}
                    <div className="hidden sm:inline-flex items-center border border-border rounded-md bg-elevated shrink-0">
                      <button
                        onClick={() => setQty(item.id, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-brand active:scale-90 transition-transform duration-100 ease-out"
                        aria-label="Decrease"
                      >
                        <HiOutlineMinusSm />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-ink tabular-nums">{item.qty}</span>
                      <button
                        onClick={() => setQty(item.id, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-brand active:scale-90 transition-transform duration-100 ease-out"
                        aria-label="Increase"
                      >
                        <HiOutlinePlusSm />
                      </button>
                    </div>

                    {/* Desktop: price */}
                    <div className="hidden sm:block text-right shrink-0 min-w-[70px]">
                      <p className="font-display font-bold text-lg text-ink leading-none">
                        ₹{item.price * item.qty}
                      </p>
                      {item.mrp > item.price && (
                        <p className="text-[11px] text-subtle line-through mt-0.5">
                          ₹{item.mrp * item.qty}
                        </p>
                      )}
                    </div>

                    {/* Desktop: remove */}
                    <button
                      onClick={() => {
                        remove(item.id);
                        toast.info("Removed");
                      }}
                      className="hidden sm:flex w-9 h-9 rounded-md text-muted hover:text-danger hover:bg-danger/10 items-center justify-center transition-[color,background-color,transform] duration-150 ease-out active:scale-90 shrink-0"
                      aria-label="Remove"
                      title="Remove"
                    >
                      <HiOutlineTrash className="text-lg" />
                    </button>
                  </div>
                );
              })}
              </div>
            </div>

            {/* Trust strip */}
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { Icon: HiOutlineTruck, h: "Free home pickup", s: "Above ₹499" },
                { Icon: HiOutlineClock, h: "Reports in 24h", s: "App + email + WhatsApp" },
                { Icon: HiOutlineShieldCheck, h: "NABL & CAP", s: "Senior pathologist verified" },
              ].map(({ Icon, h, s }) => (
                <div key={h} className="flex items-center gap-3 p-4 rounded-md bg-elevated border border-border">
                  <Icon className="text-2xl text-brand shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink leading-tight">{h}</p>
                    <p className="text-xs text-muted">{s}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Suggested add-ons */}
            {suggestions.length > 0 && (
              <div>
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="section-eyebrow mb-2">You may also need</p>
                    <h2 className="font-display font-bold text-2xl text-ink">
                      Frequently added with your tests
                    </h2>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {suggestions.map((t) => (
                    <SuggestionCard key={t.id} test={t} />
                  ))}
                </div>
              </div>
            )}

            {/* Saved for later */}
            {savedItems.length > 0 && (
              <div className="card p-6">
                <p className="text-sm font-semibold text-muted">
                  {savedItems.length} item{savedItems.length > 1 ? "s" : ""} saved for later
                </p>
              </div>
            )}
          </div>

          {/* ====================================================
              RIGHT — sticky order summary
              ==================================================== */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-4">
              <div className="card-elevated p-6">
                <h2 className="font-display font-bold text-xl text-ink mb-5">
                  Order summary
                </h2>

                {/* Coupon */}
                <div className="mb-5">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 rounded-md bg-success/10 border border-success/20">
                      <div className="flex items-center gap-2 min-w-0">
                        <HiOutlineCheckCircle className="text-success shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-success truncate">{appliedCoupon}</p>
                          <p className="text-[11px] text-muted truncate">{COUPONS[appliedCoupon].label}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => { setAppliedCoupon(null); setCoupon(""); }}
                        className="text-xs text-muted hover:text-danger underline shrink-0 ml-2"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <HiOutlineTag className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm" />
                        <input
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                          placeholder="Coupon code"
                          className="w-full pl-9 pr-3 py-3 rounded-md border border-border bg-elevated text-sm uppercase tracking-wider font-medium text-ink focus:border-brand focus:ring-4 focus:ring-brand/10 focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={applyCoupon}
                        className="px-4 py-3 rounded-md bg-ink text-surface text-sm font-semibold hover:bg-brand transition"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {!appliedCoupon && (
                    <p className="text-[11px] text-subtle mt-2">
                      Try{" "}
                      <button
                        onClick={() => setCoupon("SHAKTI200")}
                        className="font-mono font-bold text-brand hover:underline"
                      >
                        SHAKTI200
                      </button>
                      {" "}· ₹200 off above ₹999
                    </p>
                  )}
                </div>

                {/* Price breakdown */}
                <div className="space-y-2.5 text-sm pb-5 border-b border-border">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal ({count()} item{count() > 1 ? "s" : ""})</span>
                    <span className="text-ink font-medium">₹{subtotal + itemSavings}</span>
                  </div>
                  {itemSavings > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Item discount</span>
                      <span className="font-medium">− ₹{itemSavings}</span>
                    </div>
                  )}
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Coupon ({appliedCoupon})</span>
                      <span className="font-medium">− ₹{Math.round(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Home collection</span>
                    <span className="text-success font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Taxes</span>
                    <span className="text-success font-semibold">Inclusive</span>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-5 flex items-end justify-between mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">Total</p>
                    <p className="font-display font-bold text-3xl text-ink leading-none mt-1">
                      ₹{Math.round(finalTotal)}
                    </p>
                  </div>
                  {itemSavings + couponDiscount > 0 && (
                    <p className="text-xs text-success font-semibold text-right max-w-[140px]">
                      You save ₹{Math.round(itemSavings + couponDiscount)} on this order
                    </p>
                  )}
                </div>

                <Link href="/checkout" className="btn-primary w-full text-base">
                  Proceed to Checkout
                  <HiArrowRight />
                </Link>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted mt-4">
                  <HiOutlineLockClosed /> 256-bit SSL · PCI DSS compliant
                </p>
              </div>

              {/* Help block */}
              <div className="card p-5">
                <p className="text-sm font-semibold text-ink mb-1">Need help?</p>
                <p className="text-xs text-muted mb-3">Talk to a patient care specialist 24×7</p>
                <a href="tel:18001002000" className="flex items-center gap-2 text-sm font-bold text-brand">
                  <HiOutlinePhone /> 1800-100-2000
                </a>
              </div>
            </div>
          </aside>
        </div>
        {/* Spacer so the mobile sticky checkout bar doesn't cover the last content */}
        <div className="lg:hidden h-24" aria-hidden />
      </section>

      {/* Mobile sticky checkout bar — flush to bottom (mobile nav bar is hidden on /cart) */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border bg-surface/95 backdrop-blur-xl shadow-[0_-10px_30px_-10px_rgb(0_0_0_/0.15)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="container-x py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] text-muted">Total ({count()})</p>
            <p className="font-display font-bold text-xl text-ink leading-none">
              ₹{Math.round(finalTotal)}
            </p>
          </div>
          <Link href="/checkout" className="btn-primary py-3 px-5">
            Checkout <HiArrowRight />
          </Link>
        </div>
      </div>
    </>
  );
}

// ============================================================
// CHECKOUT STEPPER — visible step indicator
// ============================================================
function CheckoutStepper({ step }: { step: 1 | 2 | 3 }) {
  // Mobile gets short labels; desktop gets full labels
  const STEPS = [
    { n: 1, short: "Cart", full: "Cart" },
    { n: 2, short: "Payment", full: "Address & Payment" },
    { n: 3, short: "Confirm", full: "Confirmation" },
  ];
  return (
    <div className="border-b border-border bg-elevated">
      <div className="container-x py-3 sm:py-4">
        <div className="flex items-center justify-center gap-2 sm:gap-6 max-w-2xl mx-auto">
          {STEPS.map((s, i) => {
            const isActive = s.n === step;
            const isDone = s.n < step;
            return (
              <div key={s.n} className="flex items-center gap-2 sm:gap-6 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition shrink-0 ${
                      isActive
                        ? "bg-brand text-brand-ink shadow-[0_4px_14px_-4px_rgb(var(--brand)/0.6)]"
                        : isDone
                        ? "bg-success text-white"
                        : "bg-surface border border-border text-subtle"
                    }`}
                  >
                    {isDone ? <HiOutlineCheckCircle className="text-base sm:text-lg" /> : s.n}
                  </div>
                  {/* Mobile: only show label for active step. Desktop: all labels */}
                  <span
                    className={`text-[11px] sm:text-sm font-semibold whitespace-nowrap truncate ${
                      isActive ? "text-brand" : isDone ? "text-ink" : "text-subtle"
                    } ${isActive ? "inline" : "hidden sm:inline"}`}
                  >
                    <span className="sm:hidden">{s.short}</span>
                    <span className="hidden sm:inline">{s.full}</span>
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="w-4 sm:w-16 h-px bg-border shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SUGGESTION CARD — engaging visual layout with category icon
// ============================================================
function SuggestionCard({ test }: { test: typeof TESTS[number] }) {
  const { add } = useCart();
  const discount = Math.round(((test.mrp - test.price) / test.mrp) * 100);

  return (
    <div className="card card-hover overflow-hidden flex group">
      {/* === Visual area — colored panel with the category icon === */}
      <Link
        href={`/tests/${test.slug}`}
        className="relative w-24 sm:w-28 shrink-0 bg-gradient-to-br from-brand-soft to-accent-soft flex items-center justify-center overflow-hidden"
        aria-label={test.name}
      >
        {/* Big subtle category icon as backdrop */}
        <CategoryIcon
          name={test.category}
          className="absolute text-7xl text-brand/20 -rotate-12 -right-2 -bottom-2"
        />
        {/* Foreground icon */}
        <CategoryIcon
          name={test.category}
          className="relative text-3xl text-brand-deep group-hover:scale-110 transition-transform duration-300"
        />
        {/* Discount tag */}
        {discount > 0 && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-success text-white text-[9px] font-bold uppercase tracking-wider">
            {discount}% off
          </span>
        )}
      </Link>

      {/* === Content area === */}
      <div className="flex-1 min-w-0 p-4 flex flex-col justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-brand font-bold mb-1">
            {test.category}
          </p>
          <Link
            href={`/tests/${test.slug}`}
            className="font-semibold text-ink text-sm leading-tight hover:text-brand line-clamp-2"
          >
            {test.name}
          </Link>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-bold text-ink text-lg">₹{test.price}</span>
              <span className="text-[11px] text-subtle line-through">₹{test.mrp}</span>
            </div>
            <p className="text-[10px] text-muted">{test.parameters} param{test.parameters > 1 ? "s" : ""}</p>
          </div>

          <button
            onClick={() => {
              add({
                id: test.id,
                name: test.name,
                slug: test.slug,
                price: test.price,
                mrp: test.mrp,
                type: "test",
                parameters: test.parameters,
              });
              toast.success("Added to cart", test.name);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-brand text-brand px-3 py-1.5 text-xs font-bold hover:bg-brand hover:text-brand-ink active:scale-95 transition shrink-0"
            aria-label={`Add ${test.name}`}
          >
            <HiPlus className="text-sm" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
