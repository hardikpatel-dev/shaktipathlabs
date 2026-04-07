import {
  HiOutlineUserGroup,
  HiOutlineBeaker,
  HiOutlineLocationMarker,
  HiOutlineGlobeAlt,
  HiOutlineOfficeBuilding,
} from "react-icons/hi";

const STATS = [
  { value: "2M+", label: "Patients served", Icon: HiOutlineUserGroup },
  { value: "3,000+", label: "Tests offered", Icon: HiOutlineBeaker },
  { value: "800+", label: "Patient centres", Icon: HiOutlineLocationMarker },
  { value: "92", label: "Indian cities", Icon: HiOutlineGlobeAlt },
  { value: "14", label: "Reference labs", Icon: HiOutlineOfficeBuilding },
];

export function StatsConnector() {
  return (
    <section className="relative py-fluid-xl bg-elevated overflow-hidden">
      {/* Background flourish */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand/5 rounded-full blur-3xl" />
      </div>

      <div className="container-x relative">
        <div className="text-center mb-fluid-md">
          <p className="section-eyebrow mb-3">Trusted at scale</p>
          <h2 className="display-h2">India's growing diagnostic network</h2>
        </div>

        <div className="relative">
          {/* Connector wave — desktop only, sits behind cards */}
          <svg
            aria-hidden
            className="absolute left-0 right-0 top-1/2 -translate-y-1/2 hidden lg:block w-full h-32 pointer-events-none"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M 100 60 Q 240 0 380 60 T 660 60 T 940 60 T 1180 60"
              fill="none"
              stroke="rgb(var(--accent))"
              strokeWidth="2"
              strokeOpacity="0.4"
              strokeDasharray="6 6"
            />
          </svg>

          {/* MOBILE: horizontal scroll snap (no orphan)
              TABLET: 3-col grid wrapping nicely
              DESKTOP: 5-col flex                          */}
          <div
            className="relative -mx-5 px-5 sm:mx-0 sm:px-0
                       flex sm:grid sm:grid-cols-3 lg:grid-cols-5
                       gap-4 sm:gap-6 lg:gap-4
                       overflow-x-auto sm:overflow-visible
                       snap-x snap-mandatory sm:snap-none no-scrollbar"
          >
            {STATS.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="snap-center sm:snap-align-none
                           flex flex-col items-center text-center
                           shrink-0 w-[42%] sm:w-auto"
              >
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-surface border-2 border-accent/30 flex items-center justify-center mb-4 shadow-[0_10px_30px_-10px_rgb(0_0_0_/0.1)] relative">
                  <Icon className="text-3xl lg:text-4xl text-brand" />
                </div>
                <p className="font-display font-bold text-3xl lg:text-4xl text-ink">
                  {value}
                </p>
                <p className="text-xs lg:text-sm text-muted mt-1 font-medium">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile scroll hint */}
          <p className="sm:hidden text-center text-[11px] text-subtle mt-4">
            ← swipe to see all →
          </p>
        </div>
      </div>
    </section>
  );
}
