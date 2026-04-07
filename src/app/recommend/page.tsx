"use client";

import { useState } from "react";
import Link from "next/link";
import { PACKAGES } from "@/data/tests";
import { PackageCard } from "@/components/package-card";

const QUESTIONS = [
  {
    id: "age",
    title: "How old are you?",
    options: [
      { value: "under-25", label: "Under 25" },
      { value: "25-40", label: "25 – 40" },
      { value: "40-60", label: "40 – 60" },
      { value: "60+", label: "60+" },
    ],
  },
  {
    id: "gender",
    title: "What's your gender?",
    options: [
      { value: "female", label: "Female" },
      { value: "male", label: "Male" },
      { value: "other", label: "Other / prefer not to say" },
    ],
  },
  {
    id: "concern",
    title: "What's your main concern right now?",
    options: [
      { value: "routine", label: "Routine annual checkup" },
      { value: "fatigue", label: "Tiredness, low energy" },
      { value: "weight", label: "Weight or sugar" },
      { value: "fertility", label: "Fertility / hormones" },
    ],
  },
  {
    id: "lifestyle",
    title: "How would you describe your lifestyle?",
    options: [
      { value: "active", label: "Active, work out regularly" },
      { value: "moderate", label: "Moderate — desk job, some walks" },
      { value: "sedentary", label: "Mostly sedentary" },
    ],
  },
];

function recommend(answers: Record<string, string>) {
  const { age, gender, concern } = answers;

  if (concern === "fertility" && gender === "female") return PACKAGES.find((p) => p.slug === "shakti-women");
  if (age === "60+") return PACKAGES.find((p) => p.slug === "shakti-senior");
  if (age === "40-60" || concern === "weight") return PACKAGES.find((p) => p.slug === "shakti-advanced");
  return PACKAGES.find((p) => p.slug === "shakti-essential");
}

export default function RecommendPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const choose = (val: string) => {
    const q = QUESTIONS[step];
    setAnswers({ ...answers, [q.id]: val });
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  if (done) {
    const pkg = recommend(answers);
    return (
      <section className="container-x py-fluid-lg">
        <div className="text-center mb-fluid-md">
          <p className="section-eyebrow justify-center mb-3">Your match</p>
          <h1 className="display-h1">
            We recommend<br />
            <em className="text-brand not-italic">{pkg?.name}</em>
          </h1>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Based on your age, lifestyle and concerns — this package gives you
            the most relevant insights without unnecessary tests.
          </p>
        </div>
        <div className="max-w-md mx-auto">
          {pkg && <PackageCard pkg={pkg} featured />}
        </div>
        <div className="text-center mt-8">
          <button
            onClick={() => { setDone(false); setStep(0); setAnswers({}); }}
            className="btn-link"
          >
            ← Restart quiz
          </button>
        </div>
      </section>
    );
  }

  const q = QUESTIONS[step];
  const progress = ((step) / QUESTIONS.length) * 100;

  return (
    <section className="container-x py-fluid-lg">
      <div className="max-w-2xl mx-auto">
        <p className="section-eyebrow justify-center mb-3">Find your perfect checkup</p>
        <h1 className="display-h2 text-center mb-fluid-md">
          A 60-second quiz.<br /><em className="text-brand not-italic">A precise recommendation.</em>
        </h1>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-muted mb-2">
            <span>Question {step + 1} of {QUESTIONS.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-elevated overflow-hidden">
            <div className="h-full bg-brand transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="card p-7 lg:p-9 animate-fade-up" key={q.id}>
          <h2 className="font-display text-3xl text-ink mb-6">{q.title}</h2>
          <div className="space-y-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => choose(opt.value)}
                className="w-full text-left p-5 rounded-md border border-border hover:border-brand hover:bg-brand-soft/30 transition flex items-center justify-between group"
              >
                <span className="font-medium text-ink">{opt.label}</span>
                <span className="text-subtle group-hover:text-brand">→</span>
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-6 btn-link"
            >
              ← Back
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
