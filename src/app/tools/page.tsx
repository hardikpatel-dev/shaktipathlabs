import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";

export const metadata = {
  title: "Health Tools — Shaktipathlabs",
  description: "Free health tools — BMI calculator, diabetes risk score, ideal weight, calorie needs.",
};

const TOOLS = [
  { slug: "bmi", name: "BMI Calculator", desc: "Calculate your Body Mass Index in 5 seconds. Includes interpretation and recommendations.", time: "30s" },
  { slug: "diabetes-risk", name: "Diabetes Risk Score", desc: "Indian Diabetes Risk Score (IDRS) — clinically validated for South Asians.", time: "2 min" },
  { slug: "ideal-weight", name: "Ideal Weight Range", desc: "Personalised healthy weight range based on height, age and frame.", time: "30s" },
  { slug: "calorie-needs", name: "Daily Calorie Needs", desc: "Calculate your TDEE based on activity level for weight goals.", time: "1 min" },
];

export default function ToolsPage() {
  return (
    <>
      <section className="container-x pt-fluid-lg pb-fluid-md">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="section-eyebrow mb-3">Free for everyone</p>
            <h1 className="display-h1">
              Health tools<br />
              <em className="text-brand not-italic">that actually help.</em>
            </h1>
          </div>
          <p className="lg:col-span-5 text-muted leading-relaxed max-w-md">
            No sign-up. No data shared. Just simple, evidence-based calculators
            built around Indian clinical guidelines.
          </p>
        </div>
      </section>

      <section className="container-x pb-fluid-xl">
        <div className="grid sm:grid-cols-2 gap-6">
          {TOOLS.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="card card-hover p-7 lg:p-9 group"
            >
              <p className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">{t.time} · Free</p>
              <h3 className="font-display text-3xl text-ink leading-tight mb-3 group-hover:text-brand">{t.name}</h3>
              <p className="text-muted leading-relaxed">{t.desc}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-brand font-medium">
                Open tool <HiArrowRight />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
