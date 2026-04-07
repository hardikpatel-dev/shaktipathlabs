import { PACKAGES } from "@/data/tests";
import { PackageCard } from "@/components/package-card";

export const metadata = { title: "Health Packages — Shaktipathlabs" };

export default function PackagesPage() {
  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Curated by senior pathologists</p>
            <h1 className="display-h1">
              Health checkups that<br />
              <em className="text-brand not-italic">actually catch things.</em>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            Each package is designed around real screening guidelines — not
            inflated parameter counts. Pick what fits your stage of life.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGES.map((p, i) => (
            <PackageCard key={p.id} pkg={p} featured={i === 1} />
          ))}
        </div>
      </section>
    </>
  );
}
