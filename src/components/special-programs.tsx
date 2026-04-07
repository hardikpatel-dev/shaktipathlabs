import Link from "next/link";
import Image from "next/image";
import { IMAGERY } from "@/data/imagery";
import { HiArrowRight } from "react-icons/hi";

const PROGRAMS = [
  {
    slug: "diabetes",
    title: "Diabetes Care",
    desc: "HbA1c, glucose, insulin & lipid panels for ongoing management.",
    image: IMAGERY.programDiabetes,
    eyebrow: "Chronic care",
  },
  {
    slug: "allergy",
    title: "Allergy Profile",
    desc: "100+ allergen panels for food, dust and seasonal triggers.",
    image: IMAGERY.programAllergy,
    eyebrow: "Lifestyle",
  },
  {
    slug: "pregnancy",
    title: "Pregnancy Care",
    desc: "Trimester-wise packages for expecting mothers.",
    image: IMAGERY.programPregnancy,
    eyebrow: "Maternal",
  },
  {
    slug: "cancer",
    title: "Cancer Markers",
    desc: "Early-detection screening for the most common cancers.",
    image: IMAGERY.programCancer,
    eyebrow: "Screening",
  },
  {
    slug: "wellness",
    title: "ShaktiFit Wellness",
    desc: "Annual full-body checkups for healthy adults.",
    image: IMAGERY.programWellness,
    eyebrow: "Preventive",
  },
];

export function SpecialPrograms() {
  return (
    <section className="container-x py-fluid-xl">
      <div className="text-center mb-fluid-md">
        <p className="section-eyebrow mb-3">Curated programs</p>
        <h2 className="display-h2">Special programs for every need</h2>
        <p className="text-muted max-w-2xl mx-auto mt-4">
          Whether you're managing a chronic condition or planning a family, our
          specialty programs are built around the tests that matter most for
          your life stage.
        </p>
      </div>

      {/* MOBILE: horizontal scroll snap; TABLET+: clean 5-col grid */}
      <div
        className="-mx-5 px-5 sm:mx-0 sm:px-0
                   flex md:grid md:grid-cols-3 lg:grid-cols-5
                   gap-4 lg:gap-5
                   overflow-x-auto md:overflow-visible
                   snap-x snap-mandatory md:snap-none no-scrollbar"
      >
        {PROGRAMS.map(({ slug, title, desc, image, eyebrow }) => (
          <Link
            key={slug}
            href={`/tests?cat=${slug}`}
            className="group relative card card-hover overflow-hidden flex flex-col
                       snap-center md:snap-align-none
                       shrink-0 w-[70%] sm:w-[55%] md:w-auto"
          >
            {/* Photo */}
            <div className="relative aspect-[4/3] overflow-hidden bg-elevated">
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width:768px) 70vw, (max-width:1024px) 33vw, 20vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Bottom gradient for legibility of eyebrow */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
              {/* Eyebrow tag */}
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface/95 backdrop-blur text-[10px] uppercase tracking-wider font-bold text-brand">
                {eyebrow}
              </span>
            </div>

            {/* Body */}
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-display font-bold text-lg text-ink mb-2 group-hover:text-brand transition-colors">
                {title}
              </h3>
              <p className="text-xs text-muted leading-relaxed flex-1">{desc}</p>
              <p className="mt-4 text-sm font-bold text-brand inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Explore <HiArrowRight />
              </p>
            </div>
          </Link>
        ))}
      </div>
      <p className="md:hidden text-center text-[11px] text-subtle mt-4">
        ← swipe to see all →
      </p>
    </section>
  );
}
