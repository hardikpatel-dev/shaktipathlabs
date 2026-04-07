import { BrandDrop } from "@/components/brand-drop";

export default function Loading() {
  return (
    <div className="container-x py-fluid-xl min-h-[60vh] flex flex-col items-center justify-center">
      <BrandDrop variant="pulse" size={80} />
      <p className="text-xs uppercase tracking-[0.18em] text-muted font-semibold mt-6">
        Loading
      </p>
    </div>
  );
}
