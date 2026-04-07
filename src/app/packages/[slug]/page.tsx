import { notFound } from "next/navigation";
import Link from "next/link";
import { PACKAGES } from "@/data/tests";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { HiOutlineCheck, HiOutlineClock } from "react-icons/hi";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export default async function PackageDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();
  const discount = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);

  return (
    <>
      <section className="container-x pt-fluid-md pb-fluid-md">
        <nav className="text-xs text-muted mb-6">
          <Link href="/" className="hover:text-brand">Home</Link> / <Link href="/packages" className="hover:text-brand">Packages</Link> / <span className="text-ink">{pkg.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-4">{pkg.tagline}</p>
            <h1 className="display-h1 mb-5">{pkg.name}</h1>
            <p className="text-lg text-muted leading-relaxed mb-8 max-w-2xl">{pkg.description}</p>

            <div className="grid grid-cols-3 gap-4 max-w-xl mb-fluid-md">
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle">Tests</p>
                <p className="font-display text-2xl text-ink">{pkg.testCount}</p>
              </div>
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle">Parameters</p>
                <p className="font-display text-2xl text-ink">{pkg.parameters}</p>
              </div>
              <div className="border-l-2 border-brand pl-4">
                <p className="text-xs uppercase tracking-wider text-subtle">Report</p>
                <p className="font-display text-2xl text-ink">{pkg.reportTime.replace(" hours", "h")}</p>
              </div>
            </div>

            <h2 className="font-display text-2xl text-ink mb-4">Best for</h2>
            <p className="text-muted mb-fluid-md">{pkg.bestFor}</p>

            <h2 className="font-display text-2xl text-ink mb-5">What's included</h2>
            <div className="space-y-5">
              {pkg.includesGroups.map((g) => (
                <div key={g.title} className="pb-5 border-b border-border last:border-0">
                  <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-2">{g.title}</p>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {g.tests.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-ink">
                        <HiOutlineCheck className="text-brand" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="card p-7">
                <span className="pill mb-4">★ Bestseller</span>
                <div className="flex items-baseline gap-3 mb-1">
                  <p className="font-display text-5xl text-ink">₹{pkg.price}</p>
                  <p className="text-xl text-subtle line-through">₹{pkg.mrp}</p>
                </div>
                <p className="text-sm text-success font-medium mb-6">Save {discount}% · ₹{pkg.mrp - pkg.price}</p>

                <AddToCartButton
                  item={{
                    id: pkg.id,
                    name: pkg.name,
                    slug: pkg.slug,
                    price: pkg.price,
                    mrp: pkg.mrp,
                    type: "package",
                    parameters: pkg.parameters,
                  }}
                />

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  {pkg.highlights.map((h) => (
                    <p key={h} className="flex items-start gap-2 text-sm text-ink">
                      <HiOutlineCheck className="text-brand mt-1 shrink-0" /> {h}
                    </p>
                  ))}
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <HiOutlineClock /> Reports in {pkg.reportTime}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
