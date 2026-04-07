"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export default function BMICalculatorPage() {
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);

  const { bmi, category, color, advice } = useMemo(() => {
    const m = height / 100;
    const v = weight / (m * m);
    let category = "Normal";
    let color = "success";
    let advice = "Your BMI is in the healthy range. Keep up balanced eating and regular activity.";

    if (v < 18.5) { category = "Underweight"; color = "accent"; advice = "Your BMI suggests underweight. Consider a nutrition consult and check for thyroid/B12 deficiency."; }
    else if (v >= 23 && v < 27.5) { category = "Overweight (Asian)"; color = "accent"; advice = "Asian populations face risk at lower BMI. Consider HbA1c, lipid profile and lifestyle changes."; }
    else if (v >= 27.5) { category = "Obese (Asian)"; color = "danger"; advice = "Higher cardiovascular and diabetes risk. We recommend a full-body checkup."; }
    return { bmi: v.toFixed(1), category, color, advice };
  }, [height, weight]);

  return (
    <section className="container-x py-fluid-lg">
      <nav className="text-xs text-muted mb-6">
        <Link href="/" className="hover:text-brand">Home</Link> /{" "}
        <Link href="/tools" className="hover:text-brand">Tools</Link> /{" "}
        <span className="text-ink">BMI</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="section-eyebrow mb-3">Body Mass Index</p>
          <h1 className="display-h1 mb-5">
            What's your<br />
            <em className="text-brand not-italic">BMI?</em>
          </h1>
          <p className="text-muted leading-relaxed">
            BMI is a quick screen for whether your weight is in a healthy range
            for your height. For South Asians, the healthy range is slightly
            lower than international standards — we use the Asian cutoff.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="card p-7 lg:p-9">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="label flex items-baseline justify-between">
                  Height <span className="font-display text-2xl text-ink">{height}<span className="text-sm text-muted ml-1">cm</span></span>
                </label>
                <input
                  type="range" min="120" max="220" value={height}
                  onChange={(e) => setHeight(+e.target.value)}
                  className="w-full accent-brand"
                />
              </div>
              <div>
                <label className="label flex items-baseline justify-between">
                  Weight <span className="font-display text-2xl text-ink">{weight}<span className="text-sm text-muted ml-1">kg</span></span>
                </label>
                <input
                  type="range" min="30" max="180" value={weight}
                  onChange={(e) => setWeight(+e.target.value)}
                  className="w-full accent-brand"
                />
              </div>
            </div>

            <div className="mt-8 p-7 rounded-md bg-elevated border border-border">
              <p className="text-xs uppercase tracking-wider text-subtle mb-2">Your BMI</p>
              <div className="flex items-baseline gap-3">
                <p className="font-display text-7xl text-ink">{bmi}</p>
                <p className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                  color === "success" ? "bg-success/15 text-success" :
                  color === "accent" ? "bg-accent-soft text-ink" :
                  "bg-danger/15 text-danger"
                }`}>{category}</p>
              </div>

              {/* Scale visualization */}
              <div className="mt-6 relative h-3 rounded-full overflow-hidden bg-border">
                <div className="absolute inset-0 grid grid-cols-4">
                  <div className="bg-accent/50" />
                  <div className="bg-success/50" />
                  <div className="bg-accent/60" />
                  <div className="bg-danger/50" />
                </div>
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-ink border-2 border-surface shadow-lg transition-all"
                  style={{ left: `${Math.min(95, Math.max(2, ((parseFloat(bmi) - 15) / 25) * 100))}%`, transform: "translate(-50%, -50%)" }}
                />
              </div>
              <div className="grid grid-cols-4 mt-2 text-[10px] text-subtle">
                <span>Under</span>
                <span>Normal</span>
                <span>Over</span>
                <span>Obese</span>
              </div>

              <p className="mt-6 text-muted leading-relaxed">{advice}</p>
              <Link href="/packages" className="btn-primary mt-5">
                Book a health checkup →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
