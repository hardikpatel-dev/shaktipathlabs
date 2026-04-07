import Link from "next/link";
import Image from "next/image";
import { IMAGERY } from "@/data/imagery";
import { HiArrowRight, HiOutlineCheckCircle } from "react-icons/hi";

const SCANS = [
  { name: "X-Ray", price: 350, time: "Same day", desc: "Digital X-rays for chest, bones, joints, abdomen and dental." },
  { name: "Ultrasound", price: 750, time: "Same day", desc: "Whole abdomen, pregnancy, pelvic, thyroid, scrotal." },
  { name: "CT Scan", price: 2999, time: "24 hours", desc: "Multi-slice CT — head, chest, abdomen, spine, angiography." },
  { name: "MRI Scan", price: 3999, time: "24 hours", desc: "1.5T MRI — brain, spine, knee, shoulder, abdomen." },
  { name: "ECG", price: 199, time: "Instant", desc: "12-lead resting electrocardiogram with cardiologist report." },
  { name: "TMT (Stress Test)", price: 1499, time: "24 hours", desc: "Treadmill stress test — cardiac fitness assessment." },
  { name: "ECHO", price: 1799, time: "Same day", desc: "2D echocardiography — heart structure & function." },
  { name: "Mammography", price: 1499, time: "24 hours", desc: "Digital mammography for breast cancer screening." },
];

export const metadata = {
  title: "Radiology & Scans — Shaktipathlabs",
  description: "Book CT, MRI, ultrasound, X-ray, ECG, TMT, ECHO and mammography. Reported by senior radiologists. NABH-accredited imaging centres.",
};

export default function RadiologyPage() {
  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 lg:order-1 order-2">
            <p className="section-eyebrow mb-3">Diagnostic imaging</p>
            <h1 className="display-h1">
              Radiology &<br />
              <em className="text-brand not-italic">scans</em>, reported<br />by specialists.
            </h1>
            <p className="text-muted text-lg leading-relaxed mt-6 max-w-2xl">
              Latest-generation MRI, CT, ultrasound and X-ray equipment. Every
              scan is reported within 24 hours by senior radiologists with 15+
              years of experience. NABH accredited centres.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquiry" className="btn-primary">Book a scan</Link>
              <a href="tel:18001002000" className="btn-ghost">Talk to specialist</a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:order-2 order-1">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-md overflow-hidden border border-border">
              <Image src={IMAGERY.labDetail} alt="Radiology scan room" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-fluid-lg">
        <div className="flex items-end justify-between mb-fluid-md gap-6 flex-wrap">
          <div>
            <p className="section-eyebrow mb-3">Eight imaging modalities</p>
            <h2 className="display-h2">All scans, one centre.</h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SCANS.map((s) => (
            <div key={s.name} className="card card-hover p-6 flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.18em] text-brand font-semibold mb-2">Imaging</p>
              <h3 className="font-display text-2xl text-ink mb-2">{s.name}</h3>
              <p className="text-sm text-muted leading-relaxed flex-1">{s.desc}</p>
              <div className="mt-5 pt-5 border-t border-border flex items-end justify-between">
                <div>
                  <p className="font-display text-3xl text-ink">₹{s.price}</p>
                  <p className="text-xs text-muted">{s.time}</p>
                </div>
                <Link href="/enquiry" className="text-brand font-medium text-sm hover:underline">
                  Book →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="rounded-md bg-brand-deep text-brand-ink p-fluid-lg">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">Senior radiologist review</p>
              <h2 className="font-display text-fluid-2xl leading-[1.05] mb-4">
                Every image read twice.<br />
                <em className="text-accent not-italic">By doctors who've seen 100,000+.</em>
              </h2>
              <ul className="space-y-2 text-brand-ink/80">
                {["MD Radiology with 15+ years experience", "Dual-review on all critical findings", "Reports in 24 hours, urgent cases in 4", "Direct phone consultation available"].map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <HiOutlineCheckCircle className="text-accent shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-2">
              <Link href="/enquiry" className="rounded-full bg-accent text-brand-deep px-6 py-4 font-medium text-center hover:bg-brand-ink transition">
                Book consultation <HiArrowRight className="inline ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
