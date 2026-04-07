import Link from "next/link";
import { BrandDrop } from "@/components/brand-drop";

export default function NotFound() {
  return (
    <section className="container-x py-fluid-xl text-center relative overflow-hidden">
      {/* Massive brand drop as background */}
      <div className="relative inline-block">
        <BrandDrop size={220} className="mx-auto" />
        {/* Big 404 overlaid */}
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-6xl text-brand-ink mix-blend-difference pointer-events-none"
        >
          404
        </span>
      </div>

      <h1 className="display-h1 mt-8">Page not found.</h1>
      <p className="text-muted mt-3 mb-8 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved.
        Try the search or browse our packages.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/tests" className="btn-ghost">Browse all tests</Link>
      </div>
    </section>
  );
}
