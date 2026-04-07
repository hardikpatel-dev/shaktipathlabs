import Image from "next/image";
import { IMAGERY } from "@/data/imagery";
import {
  HiOutlineBeaker,
  HiOutlineOfficeBuilding,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
  HiOutlineUsers,
  HiOutlineGlobeAlt,
} from "react-icons/hi";

const STATS = [
  { value: "85.6M+", label: "Samples Collected", Icon: HiOutlineBeaker },
  { value: "290+", label: "Satellite Labs", Icon: HiOutlineOfficeBuilding },
  { value: "50+", label: "Quality Checks", Icon: HiOutlineShieldCheck },
  { value: "800M+", label: "Visitors Yearly", Icon: HiOutlineUserGroup },
  { value: "300+", label: "Doctor Partners", Icon: HiOutlineUsers },
  { value: "23+", label: "Countries", Icon: HiOutlineGlobeAlt },
];

export function WhyShakti() {
  return (
    <section className="container-x py-fluid-xl">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <p className="section-eyebrow mb-3">Why Shaktipathlabs</p>
          <h2 className="display-h2 mb-4">
            Diagnostic excellence,<br />
            <span className="text-brand">trusted by millions.</span>
          </h2>
          <p className="text-muted leading-relaxed mb-8 max-w-xl">
            We enable healthier lives through unmatched diagnostic expertise,
            advanced technology, and a 50-checkpoint quality protocol on every
            sample.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STATS.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="card p-5 hover:border-brand/30 transition"
              >
                <span className="w-11 h-11 rounded-md bg-brand-soft text-brand-deep flex items-center justify-center mb-4">
                  <Icon className="text-xl" />
                </span>
                <p className="font-display font-bold text-2xl text-ink">{value}</p>
                <p className="text-xs text-muted mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/5] rounded-md overflow-hidden border border-border shadow-2xl">
            <Image
              src={IMAGERY.labTech}
              alt="Lab technician at work"
              fill
              sizes="(max-width:1024px) 100vw, 40vw"
              className="object-cover"
            />
            {/* Floating quality badge */}
            <div className="absolute top-6 left-6 right-6 flex items-center gap-3 bg-surface/95 backdrop-blur-md rounded-md p-4 border border-border shadow-xl">
              <div className="w-12 h-12 rounded-md bg-success/15 text-success flex items-center justify-center shrink-0">
                <HiOutlineShieldCheck className="text-2xl" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted">Quality Protocol</p>
                <p className="font-bold text-ink">50+ checkpoints per sample</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
