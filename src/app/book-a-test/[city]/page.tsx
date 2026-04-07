import { notFound } from "next/navigation";
import Link from "next/link";
import { CITY_LIST } from "@/data/cities";
import { TESTS, PACKAGES } from "@/data/tests";
import { TestCard } from "@/components/test-card";
import { PackageCard } from "@/components/package-card";
import {
  HiOutlineLocationMarker,
  HiOutlinePhone,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi";

export function generateStaticParams() {
  return CITY_LIST.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const c = CITY_LIST.find((x) => x.slug === city);
  if (!c) return {};
  return {
    title: `Book a Test in ${c.name} — Shaktipathlabs`,
    description: `Book pathology tests, full-body checkups & home sample collection in ${c.name}. ${c.centres} collection centres. NABL & CAP accredited.`,
    keywords: [`pathology lab ${c.name}`, `blood test ${c.name}`, `health checkup ${c.name}`, `home collection ${c.name}`],
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const c = CITY_LIST.find((x) => x.slug === city);
  if (!c) notFound();

  const popularTests = TESTS.filter((t) => t.popular).slice(0, 8);
  const popularPackages = PACKAGES.filter((p) => p.popular).slice(0, 3);

  return (
    <>
      {/* HERO — city specific */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="absolute inset-0 grain opacity-50" />
        <div className="container-x relative pt-fluid-lg pb-fluid-lg">
          <nav className="text-xs text-muted mb-6">
            <Link href="/" className="hover:text-brand">Home</Link> /{" "}
            <Link href="/locate" className="hover:text-brand">Cities</Link> /{" "}
            <span className="text-ink">{c.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="section-eyebrow mb-4">Since {c.established} · {c.state}</p>
              <h1 className="display-h1 mb-5">
                Pathology in<br />
                <em className="text-brand not-italic">{c.name},</em> done right.
              </h1>
              <p className="text-fluid-base text-muted leading-relaxed max-w-2xl">{c.hero}</p>
            </div>
            <div className="lg:col-span-4 w-full">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="border-l-2 border-brand pl-3">
                  <p className="font-display text-2xl sm:text-3xl text-ink">{c.centres}</p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-subtle">Centres</p>
                </div>
                <div className="border-l-2 border-brand pl-3">
                  <p className="font-display text-2xl sm:text-3xl text-ink">24h</p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-subtle">Reports</p>
                </div>
                <div className="border-l-2 border-brand pl-3">
                  <p className="font-display text-2xl sm:text-3xl text-ink">3K+</p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-subtle">Tests</p>
                </div>
              </div>
              <Link href="/book/home-collection" className="btn-primary w-full mt-6">
                Book home pickup
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why us in this city */}
      <section className="container-x py-fluid-lg">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="section-eyebrow mb-3">Why {c.name} chooses us</p>
            <h2 className="display-h2">Local roots.<br /><em className="text-brand not-italic">National standards.</em></h2>
          </div>
          <ul className="lg:col-span-7 space-y-5">
            {c.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-4 pb-5 border-b border-border last:border-0">
                <span className="font-display text-3xl text-brand/30 leading-none">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-ink text-lg leading-relaxed">{h}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Centres list */}
      <section className="bg-elevated py-fluid-lg">
        <div className="container-x">
          <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
            <div>
              <p className="section-eyebrow mb-3">Where to find us</p>
              <h2 className="display-h2">Collection centres in {c.name}</h2>
            </div>
            <Link href="/locate" className="btn-link">View on map →</Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.centresList.map((centre) => (
              <div key={centre.name} className="card p-6 card-hover">
                <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-2">
                  Centre
                </p>
                <h3 className="font-display text-xl text-ink mb-3">{centre.name}</h3>
                <div className="space-y-2 text-sm text-muted">
                  <p className="flex items-start gap-2">
                    <HiOutlineLocationMarker className="text-brand mt-0.5 shrink-0" />
                    {centre.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <HiOutlinePhone className="text-brand shrink-0" />
                    <a href={`tel:${centre.phone}`} className="hover:text-brand">{centre.phone}</a>
                  </p>
                  <p className="flex items-center gap-2">
                    <HiOutlineClock className="text-brand shrink-0" />
                    {centre.hours}
                  </p>
                </div>
                <Link
                  href={`/book/home-collection`}
                  className="mt-5 inline-flex items-center gap-1 text-sm text-brand font-medium hover:underline"
                >
                  Book at this centre →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular packages in city */}
      <section className="container-x py-fluid-lg">
        <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
          <div>
            <p className="section-eyebrow mb-3">Most-booked in {c.name}</p>
            <h2 className="display-h2">Popular health checkups</h2>
          </div>
          <Link href="/packages" className="btn-link">All packages →</Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularPackages.map((p, i) => (
            <PackageCard key={p.id} pkg={p} featured={i === 1} />
          ))}
        </div>
      </section>

      {/* Popular tests */}
      <section className="container-x pb-fluid-xl">
        <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
          <div>
            <p className="section-eyebrow mb-3">Trending tests in {c.name}</p>
            <h2 className="display-h2">Most-booked tests this week</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {popularTests.map((t) => (
            <TestCard key={t.id} test={t} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-fluid-xl">
        <div className="rounded-md bg-brand-deep text-brand-ink p-fluid-lg relative overflow-hidden">
          <div aria-hidden className="absolute -right-20 -top-20 w-[400px] h-[400px] rounded-full border border-brand-ink/10" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">· Free home collection</p>
              <h2 className="font-display text-fluid-2xl leading-[1.05] mb-3">
                Book now in {c.name}<br />
                <em className="text-accent not-italic">— get sample collected tomorrow.</em>
              </h2>
              <p className="text-brand-ink/70 max-w-xl">
                30-minute pickup window. ID-verified phlebotomist. Reports in 24 hours.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <Link href="/book/home-collection" className="rounded-full bg-accent text-brand-deep px-6 py-4 font-medium text-center hover:bg-brand-ink transition">
                Book home collection
              </Link>
              <a href="tel:18001002000" className="rounded-full border border-brand-ink/30 text-brand-ink px-6 py-4 font-medium text-center hover:bg-brand-ink hover:text-brand-deep transition">
                <HiOutlinePhone className="inline mr-2" />Call 1800-100-2000
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
