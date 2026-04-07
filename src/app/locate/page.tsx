import Link from "next/link";
import { CITY_LIST } from "@/data/cities";
import { HiOutlineLocationMarker, HiOutlineSearch } from "react-icons/hi";

export const metadata = {
  title: "Find a Centre — Shaktipathlabs",
  description: "Locate Shaktipathlabs collection centres across India. 92+ cities, 800+ centres, 24/7 home collection.",
};

export default function LocatePage() {
  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">800+ centres · 92 cities</p>
            <h1 className="display-h1">
              Find your<br />
              <em className="text-brand not-italic">nearest centre.</em>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            Walk in, or schedule a free home pickup. Either way, we've made
            sure there's a Shaktipathlabs centre within 5 km of every Indian
            metro and Tier-2 city.
          </p>
        </div>
      </section>

      {/* Mock map + cities */}
      <section className="container-x pb-fluid-xl">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Map placeholder */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="card p-2 overflow-hidden">
              <div className="aspect-[4/3] rounded-md relative overflow-hidden bg-elevated">
                {/* Stylised map grid */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgb(var(--border))" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="400" height="300" fill="url(#grid)"/>
                  {/* India outline approximation */}
                  <path d="M 130 60 Q 200 50 260 70 L 290 110 Q 310 160 280 220 L 200 270 Q 150 250 120 200 L 100 130 Z"
                        fill="rgb(var(--brand-soft))" stroke="rgb(var(--brand))" strokeWidth="1.5" opacity="0.6"/>
                  {/* Centre dots */}
                  {[
                    [180, 95, "Delhi"],
                    [155, 175, "Mumbai"],
                    [225, 215, "Bengaluru"],
                    [225, 105, "Lucknow"],
                    [240, 120, "Varanasi"],
                    [255, 240, "Chennai"],
                    [270, 165, "Hyderabad"],
                  ].map(([x, y, name]) => (
                    <g key={name as string}>
                      <circle cx={x as number} cy={y as number} r="6" fill="rgb(var(--brand))" />
                      <circle cx={x as number} cy={y as number} r="11" fill="rgb(var(--brand))" opacity="0.25" className="animate-pulse" />
                      <text x={(x as number) + 12} y={(y as number) + 4} fontSize="10" fontFamily="serif" fill="rgb(var(--ink))">{name}</text>
                    </g>
                  ))}
                </svg>
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-surface/90 backdrop-blur text-xs text-muted">
                  · 92 cities mapped
                </div>
              </div>
            </div>
          </div>

          {/* Cities list */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative mb-5">
              <HiOutlineSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-muted" />
              <input className="input pl-12" placeholder="Search city or pincode..." />
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2">
              {CITY_LIST.map((c) => (
                <Link
                  key={c.slug}
                  href={`/book-a-test/${c.slug}`}
                  className="flex items-center justify-between p-4 rounded-md border border-border hover:border-brand hover:bg-brand-soft/30 transition group"
                >
                  <div className="flex items-start gap-3">
                    <HiOutlineLocationMarker className="text-brand text-xl mt-0.5" />
                    <div>
                      <p className="font-medium text-ink">{c.name}</p>
                      <p className="text-xs text-muted">{c.state} · {c.centres} centres</p>
                    </div>
                  </div>
                  <span className="text-subtle group-hover:text-brand">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
