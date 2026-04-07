import { notFound } from "next/navigation";
import Link from "next/link";
import { TESTS } from "@/data/tests";
import { TestCard } from "@/components/test-card";
import { AddToCartButton } from "@/components/add-to-cart-button";
import {
  HiOutlineClock,
  HiOutlineBeaker,
  HiOutlineCheckCircle,
  HiOutlineExclamation,
} from "react-icons/hi";

export function generateStaticParams() {
  return TESTS.map((t) => ({ slug: t.slug }));
}

export default async function TestDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const test = TESTS.find((t) => t.slug === slug);
  if (!test) notFound();

  const related = TESTS.filter((t) => t.category === test.category && t.id !== test.id).slice(0, 4);
  const discount = Math.round(((test.mrp - test.price) / test.mrp) * 100);

  return (
    <>
      <section className="container-x pt-fluid-md pb-fluid-md">
        <nav className="text-xs text-muted mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span>/</span>
          <Link href="/tests" className="hover:text-brand">Tests</Link>
          <span>/</span>
          <span className="text-ink">{test.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-4">{test.category}</p>
            <h1 className="display-h1 mb-5">{test.name}</h1>
            <p className="text-lg text-muted leading-relaxed max-w-2xl mb-8">
              {test.description}
            </p>

            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl">
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle mb-1">Parameters</p>
                <p className="font-display text-2xl text-ink">{test.parameters}</p>
              </div>
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle mb-1">Report in</p>
                <p className="font-display text-2xl text-ink">{test.reportTime}</p>
              </div>
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle mb-1">Fasting</p>
                <p className="font-display text-2xl text-ink">{test.fasting ? "Yes" : "No"}</p>
              </div>
            </div>
          </div>

          {/* Sticky price card */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="card p-7">
                <div className="flex items-baseline gap-3 mb-1">
                  <p className="font-display text-5xl text-ink">₹{test.price}</p>
                  <p className="text-xl text-subtle line-through">₹{test.mrp}</p>
                </div>
                <p className="text-sm text-success font-medium mb-6">
                  Save ₹{test.mrp - test.price} ({discount}% off)
                </p>

                <AddToCartButton
                  item={{
                    id: test.id,
                    name: test.name,
                    slug: test.slug,
                    price: test.price,
                    mrp: test.mrp,
                    type: "test",
                    parameters: test.parameters,
                  }}
                />

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  {[
                    "Free home sample collection",
                    "Reports on email & WhatsApp",
                    "Senior pathologist verified",
                    "Cancel anytime before pickup",
                  ].map((b) => (
                    <p key={b} className="flex items-center gap-2 text-sm text-ink">
                      <HiOutlineCheckCircle className="text-success" /> {b}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Preparation + Who needs */}
      <section className="container-x py-fluid-lg">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-7 lg:p-9">
            <p className="section-eyebrow mb-3">Before you book</p>
            <h2 className="font-display text-3xl text-ink mb-5">How to prepare</h2>
            <ul className="space-y-3">
              {test.preparation.map((p, i) => (
                <li key={i} className="flex items-start gap-3 text-ink">
                  <span className="font-display text-brand text-xl leading-none mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {test.fasting && (
              <div className="mt-6 p-4 rounded-md bg-accent-soft text-ink text-sm flex items-start gap-3">
                <HiOutlineExclamation className="text-accent text-xl mt-0.5 shrink-0" />
                <span>
                  This test requires fasting. Schedule a morning slot for accurate results.
                </span>
              </div>
            )}
          </div>

          <div className="card p-7 lg:p-9">
            <p className="section-eyebrow mb-3">Who should take this</p>
            <h2 className="font-display text-3xl text-ink mb-5">Recommended for</h2>
            <ul className="space-y-3">
              {test.whoNeeds.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-ink">
                  <HiOutlineCheckCircle className="text-brand text-xl mt-0.5 shrink-0" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-x pb-fluid-xl">
          <div className="flex items-end justify-between mb-fluid-md">
            <div>
              <p className="section-eyebrow mb-3">You might also need</p>
              <h2 className="display-h2">Related tests</h2>
            </div>
            <Link href="/tests" className="btn-link">All tests →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((t) => (
              <TestCard key={t.id} test={t} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
