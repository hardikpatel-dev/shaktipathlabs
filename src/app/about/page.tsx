import Link from "next/link";
import { HiOutlineCheckCircle } from "react-icons/hi";

export const metadata = { title: "About — Shaktipathlabs" };

export default function AboutPage() {
  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <p className="section-eyebrow mb-4">Founded 1998 in Varanasi</p>
        <h1 className="display-h1 max-w-4xl">
          A pathology network built on
          <em className="text-brand not-italic"> twenty-five years </em>
          of clinical trust.
        </h1>
      </section>

      {/* Story */}
      <section className="container-x py-fluid-lg">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              <em className="text-ink not-italic">Shaktipathlabs</em> began in a single 400-square-foot
              clinic in the lanes of Lanka, Varanasi. Dr. Shakti Prasad,
              a young pathologist with a hospital fellowship from PGIMER,
              wanted to do one thing well: <em className="text-ink not-italic">give patients results
              they could trust without travelling 80 kilometres for a CBC</em>.
            </p>
            <p>
              Twenty-five years and ninety-two cities later, that mission hasn't
              changed. We've added robotic analyzers, NABL & CAP accreditations,
              an app used by two million Indians — but the principle is the same.
            </p>
            <p>
              Today, Shaktipathlabs runs 14 reference laboratories, 800+ certified
              phlebotomists, and a logistics network that gets samples from a
              village in Mirzapur to a centrifuge in Varanasi within three hours.
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="card p-7">
              <p className="font-display text-6xl text-brand">25+</p>
              <p className="text-sm text-muted mt-1 mb-5">Years of clinical service</p>
              <div className="space-y-3 text-sm">
                {[
                  ["2 million", "Patients served"],
                  ["92", "Cities present"],
                  ["14", "Reference labs"],
                  ["800+", "Phlebotomists"],
                  ["3,000+", "Tests offered"],
                ].map(([n, l]) => (
                  <div key={l} className="flex items-baseline justify-between border-b border-border pb-2 last:border-0">
                    <span className="text-muted">{l}</span>
                    <span className="font-display text-xl text-ink">{n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality */}
      <section id="quality" className="bg-elevated py-fluid-xl">
        <div className="container-x">
          <p className="section-eyebrow mb-3">Our quality manifesto</p>
          <h2 className="display-h2 mb-fluid-md max-w-3xl">
            Six commitments. <em className="text-brand not-italic">Zero compromises.</em>
          </h2>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              ["NABL accreditation", "ISO 15189 compliant for medical laboratories. Audited annually by independent assessors."],
              ["CAP accreditation", "College of American Pathologists certification — fewer than 50 Indian labs hold it."],
              ["Dual review", "Every abnormal result is reviewed by two MD-qualified pathologists before being released."],
              ["Cold chain", "Temperature-monitored transport from doorstep to lab. SMS alerts if breached."],
              ["50-checkpoint protocol", "Each sample passes through 50+ quality checkpoints before reporting."],
              ["Sample audit trail", "Track your sample's journey end-to-end on the app, in real time."],
            ].map(([h, b]) => (
              <div key={h} className="border-l-2 border-brand pl-6">
                <h3 className="font-display text-2xl text-ink mb-2">{h}</h3>
                <p className="text-muted leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-fluid-xl text-center">
        <p className="section-eyebrow justify-center mb-3">Ready to begin?</p>
        <h2 className="display-h2 mb-6 max-w-2xl mx-auto">
          Book your first test in under a minute.
        </h2>
        <div className="flex justify-center gap-3">
          <Link href="/packages" className="btn-primary">Browse packages</Link>
          <Link href="/enquiry" className="btn-ghost">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
