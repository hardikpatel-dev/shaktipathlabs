/**
 * Trust strip — Indian medical accreditations.
 *
 * Designed for a local Indian path lab brand. Uses only Indian-relevant
 * accreditation bodies (no American/foreign certifications), with a subtle
 * tricolor accent (saffron · white · green) to reinforce the Indian
 * heritage without being kitsch.
 */

import {
  HiOutlineShieldCheck,
  HiOutlineBeaker,
  HiOutlineAcademicCap,
  HiOutlineOfficeBuilding,
  HiOutlineHeart,
} from "react-icons/hi";

const BADGES = [
  {
    icon: HiOutlineShieldCheck,
    label: "NABL Accredited",
    sub: "ISO 15189 · Govt of India",
  },
  {
    icon: HiOutlineAcademicCap,
    label: "ICMR Recognised",
    sub: "Indian Council of Medical Research",
  },
  {
    icon: HiOutlineOfficeBuilding,
    label: "MoHFW Registered",
    sub: "Ministry of Health & Family Welfare",
  },
  {
    icon: HiOutlineHeart,
    label: "Ayushman Bharat",
    sub: "Empanelled provider",
  },
  {
    icon: HiOutlineBeaker,
    label: "ISO 9001:2015",
    sub: "Quality management",
  },
];

export function TrustStrip() {
  return (
    <section className="relative border-y border-border bg-elevated">
      {/* Tricolor accent — top edge */}
      <div aria-hidden className="absolute top-0 left-0 right-0 h-0.5 flex">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="container-x py-7">
        {/* Header — frames the badges as a Made-in-India trust statement */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-bold flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF9933]" />
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#138808]" />
            Trusted by India's most credible medical bodies
          </p>
          <p className="text-[11px] text-muted">
            Verified diagnostics · Since <span className="font-bold text-ink">1998</span>
          </p>
        </div>

        {/* Badge row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5">
          {BADGES.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3 group">
              <span className="w-11 h-11 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center shrink-0 group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                <Icon className="text-xl" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-ink text-sm leading-tight">{label}</p>
                <p className="text-[11px] text-muted leading-tight mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
