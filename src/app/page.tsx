import Link from "next/link";
import { TESTS, PACKAGES, CATEGORIES } from "@/data/tests";
import { TestCard } from "@/components/test-card";
import { PackageCard } from "@/components/package-card";
import { CategoryIcon } from "@/components/category-icon";
import { HeroBookingCard } from "@/components/hero-booking-card";
import { HeroCarousel } from "@/components/hero-carousel";
import { BrandDropField } from "@/components/brand-drop";
import { StatsConnector } from "@/components/stats-connector";
import { SpecialPrograms } from "@/components/special-programs";
import { WhyShakti } from "@/components/why-shakti";
import { DownloadApp } from "@/components/download-app";
import {
  HiOutlineCalculator,
  HiOutlineSparkles,
  HiOutlineLocationMarker,
  HiOutlineHeart,
  HiOutlineCheckCircle,
  HiArrowRight,
  HiOutlineTruck,
  HiOutlineDocumentText,
  HiOutlineShieldCheck,
  HiOutlinePhone,
  HiOutlineDownload,
  HiOutlineCloudUpload,
  HiOutlineStar,
} from "react-icons/hi";

export default function HomePage() {
  // Cap popular tests to a number that fills the grid cleanly
  const popularTests = TESTS.filter((t) => t.popular).slice(0, 4);
  const popularPackages = PACKAGES.filter((p) => p.popular);

  return (
    <>
      {/* ============================================================
          HERO — action-forward, two-column with prominent booking card
          ============================================================ */}
      <section className="relative bg-gradient-to-b from-elevated to-surface overflow-hidden">
        {/* Floating brand drops as identity watermark */}
        <BrandDropField />
        {/* Subtle decorative blobs */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-brand/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="container-x relative pt-6 lg:pt-10 pb-10 lg:pb-fluid-lg">
          {/* Top headline row — full-width, no awkward right-column competition */}
          <div className="mb-6 lg:mb-8">
            {/* Trust badges — three individual chips */}
            <div className="inline-flex flex-wrap items-center gap-1.5 mb-4">
              {[
                { label: "NABL", sub: "Accredited" },
                { label: "CAP", sub: "Certified" },
                { label: "ISO 15189", sub: "Compliant" },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border text-[10px] font-bold text-ink"
                >
                  <HiOutlineCheckCircle className="text-success text-sm" />
                  <span className="uppercase tracking-wider">{b.label}</span>
                  <span className="text-muted font-semibold normal-case tracking-normal">
                    {b.sub}
                  </span>
                </span>
              ))}
            </div>

            {/* Headline + delighted stat trio side-by-side on lg, stacked on mobile */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              {/* Headline — clean two-line layout */}
              <h1 className="font-display font-extrabold text-[28px] sm:text-4xl lg:text-[58px] leading-[1.05] tracking-[-0.02em] text-ink">
                Diagnostics<br />
                you can{" "}
                <span
                  className="font-brand italic font-bold text-brand tracking-[-0.025em]"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 30' }}
                >
                  trust
                </span>
                <span className="text-brand">.</span>
              </h1>

              {/* Stat trio — delighted with hover lift, live dot, animated underline */}
              <div className="flex items-center gap-3 sm:gap-5 lg:gap-6 lg:pb-3 shrink-0">
                {[
                  { value: "3,000", suffix: "+", label: "Tests" },
                  { value: "92", suffix: "", label: "Cities" },
                  { value: "24", suffix: "h", label: "Reports" },
                ].map((stat, i) => (
                  <div key={stat.label} className="flex items-stretch">
                    <div className="group relative cursor-default">
                      <p className="font-display font-extrabold text-2xl lg:text-[34px] text-ink leading-none tracking-tight transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                        {stat.value}
                        {stat.suffix && (
                          <span className="text-brand">{stat.suffix}</span>
                        )}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-muted mt-1.5 font-bold relative inline-block">
                        {stat.label}
                        {/* Animated underline that draws on hover */}
                        <span className="absolute left-0 -bottom-0.5 h-px w-full bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out" />
                      </p>
                    </div>
                    {/* Divider — between stats only */}
                    {i < 2 && (
                      <div className="ml-3 sm:ml-5 lg:ml-6 w-px self-stretch bg-gradient-to-b from-transparent via-border to-transparent" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main hero grid — carousel left (dominant) + booking card right */}
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* LEFT — auto-rotating carousel */}
            <div className="lg:col-span-8">
              <HeroCarousel />
            </div>

            {/* RIGHT — booking card */}
            <div className="lg:col-span-4">
              <HeroBookingCard />
            </div>
          </div>
        </div>
      </section>

      {/* India's growing diagnostic network */}
      <StatsConnector />

      {/* Special programs */}
      <SpecialPrograms />

      {/* Why Shaktipathlabs */}
      <WhyShakti />

      {/* ============================================================
          CATEGORIES — horizontal scroll on mobile, grid on desktop
          ============================================================ */}
      <section className="container-x py-fluid-xl">
        <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
          <div>
            <p className="section-eyebrow mb-3">Browse by health concern</p>
            <h2 className="display-h2 max-w-xl">Find tests by symptom</h2>
          </div>
          <Link href="/tests" className="btn-link">All categories →</Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/tests?cat=${cat.id}`}
              className="group flex flex-col items-center justify-center gap-3 p-5 rounded-md border border-border bg-surface hover:border-brand hover:bg-brand-soft/40 transition-all min-h-[120px]"
            >
              <span className="w-12 h-12 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                <CategoryIcon name={cat.icon} className="text-2xl" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-ink text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================
          POPULAR PACKAGES — featured center
          ============================================================ */}
      <section className="bg-elevated py-fluid-xl">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 mb-fluid-md items-end">
            <div className="lg:col-span-7">
              <p className="section-eyebrow mb-3">Curated by our pathologists</p>
              <h2 className="display-h2">
                Full-body health checkups
              </h2>
            </div>
            <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
              Each package is built around real screening guidelines from ICMR
              and WHO. Designed to catch what matters, without inflating the bill
              with unnecessary tests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPackages.map((p, i) => (
              <PackageCard key={p.id} pkg={p} featured={i === 1} />
            ))}
          </div>

          <div className="text-center mt-fluid-md">
            <Link href="/packages" className="btn-ghost">
              See all packages <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW IT WORKS — numbered editorial, not card grid
          ============================================================ */}
      <section className="container-x py-fluid-xl">
        <div className="max-w-2xl mb-fluid-md">
          <p className="section-eyebrow mb-3">How it works</p>
          <h2 className="display-h2">From booking to report in 4 steps</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 relative">
          {[
            {
              n: "01",
              title: "Choose a test",
              body: "Browse 3,000+ tests or pick a curated package. Doctor consult included on most.",
              icon: HiOutlineDocumentText,
            },
            {
              n: "02",
              title: "Schedule pickup",
              body: "Pick a 30-minute slot. Free home collection above ₹499 across 92 cities.",
              icon: HiOutlineTruck,
            },
            {
              n: "03",
              title: "Sample collected",
              body: "A trained, ID-verified phlebotomist arrives at your door. 7 minutes flat.",
              icon: HiOutlineShieldCheck,
            },
            {
              n: "04",
              title: "Report in 24h",
              body: "Reports on app, email and WhatsApp. Reviewed by senior pathologists.",
              icon: HiOutlineCheckCircle,
            },
          ].map(({ n, title, body, icon: Icon }) => (
            <div key={n} className="relative pl-0">
              <div className="flex items-start gap-4 mb-3">
                <span className="font-display text-5xl text-brand/30 leading-none">{n}</span>
                <Icon className="text-2xl text-brand mt-1" />
              </div>
              <h3 className="font-display text-xl text-ink mb-2">{title}</h3>
              <p className="text-sm text-muted leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          POPULAR TESTS
          ============================================================ */}
      <section className="container-x py-fluid-xl">
        <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
          <div>
            <p className="section-eyebrow mb-3">Most booked this week</p>
            <h2 className="display-h2">Popular pathology tests</h2>
          </div>
          <Link href="/tests" className="btn-link">All tests →</Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTests.map((t) => (
            <TestCard key={t.id} test={t} />
          ))}
        </div>
      </section>

      {/* ============================================================
          QUALITY EDITORIAL — split, oversized type
          ============================================================ */}
      <section className="bg-brand-deep text-brand-ink py-fluid-xl relative overflow-hidden">
        <div
          aria-hidden
          className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full border border-brand-ink/10"
          style={{ transform: "translate(40%, -40%)" }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full border border-brand-ink/5"
          style={{ transform: "translate(40%, -40%)" }}
        />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent mb-5 font-bold">
                Quality protocol
              </p>
              <h2 className="font-display font-bold text-fluid-3xl leading-[1.05] mb-6">
                50+ quality checks<br />
                on every sample,<br />
                <span className="text-accent">before reporting.</span>
              </h2>
              <p className="text-brand-ink/80 text-lg leading-relaxed max-w-xl mb-8">
                Our labs run a 50-checkpoint quality protocol on every sample,
                from temperature-controlled transport to dual pathologist review.
                NABL accredited. CAP certified. ISO 15189 compliant.
              </p>
              <Link href="/about#quality" className="inline-flex items-center gap-2 text-accent font-semibold hover:underline underline-offset-4">
                See our quality standards <HiArrowRight />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-5">
                {[
                  ["NABL & CAP", "Both major Indian and international accreditations"],
                  ["Senior pathologist review", "Every report signed by an MD-qualified pathologist"],
                  ["Cold-chain logistics", "Temperature-monitored transport from doorstep to lab"],
                  ["Audit trail per sample", "Track your sample's journey end-to-end on the app"],
                ].map(([h, s]) => (
                  <li key={h as string} className="flex items-start gap-4 pb-5 border-b border-brand-ink/10 last:border-0">
                    <HiOutlineCheckCircle className="text-accent text-xl mt-1 shrink-0" />
                    <div>
                      <p className="font-medium text-brand-ink">{h}</p>
                      <p className="text-sm text-brand-ink/60 mt-1">{s}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS — editorial, varied widths
          ============================================================ */}
      <section className="container-x pt-fluid-xl pb-fluid-md">
        <div className="mb-fluid-md max-w-2xl">
          <p className="section-eyebrow mb-3">Trusted by 2 million Indians</p>
          <h2 className="display-h2">What our patients say</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-5">
          {[
            {
              q: "The phlebotomist arrived in 22 minutes. My report was on email by next morning. I've stopped going to clinics.",
              n: "Anjali Mehta",
              r: "Mumbai · Shakti Advanced",
              span: "md:col-span-7",
            },
            {
              q: "Caught my early-stage diabetes that two other labs missed. Genuinely grateful.",
              n: "Rajesh Kumar",
              r: "Lucknow · HbA1c",
              span: "md:col-span-5",
            },
            {
              q: "My mother is 72 and bedridden. Their team made it dignified for her. That matters.",
              n: "Priya Sharma",
              r: "Delhi · Senior 60+",
              span: "md:col-span-5",
            },
            {
              q: "Booked at 11 PM, sample taken at 7 AM. App flow is the cleanest I've used in healthcare.",
              n: "Vikram Singh",
              r: "Bengaluru · Vitamin D",
              span: "md:col-span-7",
            },
          ].map((t, i) => (
            <figure
              key={i}
              className={`${t.span} card p-7 lg:p-9 flex flex-col justify-between`}
            >
              <blockquote className="font-display text-fluid-lg text-ink leading-snug">
                <span className="text-brand mr-1">"</span>{t.q}<span className="text-brand">"</span>
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-brand-soft text-brand-deep flex items-center justify-center font-display">
                  {t.n[0]}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{t.n}</p>
                  <p className="text-xs text-muted">{t.r}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ============================================================
          CTA — refined coupon (audit fixes applied)
          ============================================================ */}
      <section className="container-x pt-0 pb-fluid-md lg:pb-fluid-lg">
        <div className="relative overflow-hidden rounded-md bg-surface border border-border grid lg:grid-cols-12">
          {/* Slim yellow accent on the left edge */}
          <div aria-hidden className="absolute left-0 top-0 bottom-0 w-1 bg-accent z-20" />

          {/* === Subtle backdrop — single soft yellow corner glow only === */}
          <div
            aria-hidden
            className="absolute -right-32 -top-32 w-[400px] h-[400px] rounded-full bg-accent/[0.06] blur-3xl pointer-events-none"
          />

          {/* === CONTENT === */}
          <div className="lg:col-span-8 relative z-10 p-8 sm:p-10 lg:p-14">
            {/* Promo pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent-soft text-ink mb-6 border border-accent/30">
              <HiOutlineSparkles className="text-base text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Limited time · New users only
              </span>
            </div>

            {/* Headline — clear hierarchy: small line then big italic statement */}
            <p className="font-display font-bold text-xl sm:text-2xl text-muted mb-2">
              Book your first test today.
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-brand italic mb-5">
              Save ₹200 instantly.
            </h2>

            <p className="text-muted text-base leading-relaxed max-w-xl mb-8">
              On any health package above ₹999. Free home collection.
              Reports in 24 hours.
            </p>

            {/* Coupon code + CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Coupon — quieter, smaller, lighter than the button */}
              <div className="inline-flex items-center gap-3 px-4 py-3 rounded-md bg-elevated border border-dashed border-brand/30 self-start sm:self-auto">
                <span className="text-[10px] uppercase tracking-wider text-subtle font-bold">
                  Code
                </span>
                <span className="font-mono font-bold text-brand text-base tracking-wider">
                  SHAKTI200
                </span>
              </div>

              {/* Button — heavier than the coupon, this is the action */}
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-brand text-brand-ink px-7 py-4 font-bold transition-[transform,background-color] duration-200 ease-out hover:bg-brand-deep active:scale-[0.97]"
              >
                Claim ₹200 off
                <HiArrowRight className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Inline trust row — more breathing room */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-10 pt-6 border-t border-border text-sm text-muted">
              <span className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-success" /> No signup fee
              </span>
              <span className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-success" /> Free cancellation
              </span>
              <span className="flex items-center gap-2">
                <HiOutlineCheckCircle className="text-success" /> NABL accredited
              </span>
            </div>
          </div>

          {/* === RIGHT — discount panel with stronger hierarchy === */}
          <div className="lg:col-span-4 relative bg-elevated border-t lg:border-t-0 lg:border-l border-border flex items-center justify-center p-10 z-10">
            <div className="text-center relative">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted font-bold mb-3">
                You save
              </p>
              {/* Big number — italic only, no skew. Uniform with the headline italic */}
              <p className="font-display font-extrabold text-7xl lg:text-[7.5rem] text-brand leading-[0.85] italic">
                ₹200
              </p>
              <p className="text-sm uppercase tracking-[0.22em] text-brand font-bold mt-3">
                Flat off
              </p>
              <div className="w-10 h-px bg-border mx-auto my-5" />
              <p className="text-xs text-muted leading-relaxed">
                Valid on packages<br />
                above <span className="font-bold text-ink">₹999</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download mobile app */}
      <DownloadApp />

      {/* ============================================================
          TOOLS PROMO — health calculators + recommendation
          ============================================================ */}
      <section className="bg-elevated py-fluid-xl">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-fluid-md">
            <div className="lg:col-span-7">
              <p className="section-eyebrow mb-3">Free health tools</p>
              <h2 className="display-h2">
                Calculators & risk scores
              </h2>
            </div>
            <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
              No login required. Evidence-based calculators built around Indian
              clinical guidelines (ICMR, IDRS).
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { href: "/recommend", title: "Find my checkup", desc: "60-second quiz to match the right package", Icon: HiOutlineSparkles },
              { href: "/tools/bmi", title: "BMI calculator", desc: "Asian-cutoff BMI with health advice", Icon: HiOutlineCalculator },
              { href: "/tools", title: "Health risk score", desc: "IDRS scoring for South Asians", Icon: HiOutlineHeart },
              { href: "/locate", title: "Find a centre", desc: "800+ centres across 92 cities", Icon: HiOutlineLocationMarker },
            ].map(({ href, title, desc, Icon }) => (
              <Link
                key={href}
                href={href}
                className="card card-hover p-6 group"
              >
                <span className="w-12 h-12 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center mb-4 group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                  <Icon className="text-2xl" />
                </span>
                <h3 className="font-display text-xl text-ink mb-2 group-hover:text-brand">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{desc}</p>
                <p className="mt-4 text-sm text-brand font-medium">Open →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
