/**
 * BrandDrop — the Shaktipathlabs visual identity element.
 *
 * Extracts the drop-with-pulse-and-spark from the Logo into a standalone
 * component that can be used as:
 *   • Empty state illustration   (variant="solid", size big)
 *   • Background watermark        (variant="watermark", size huge)
 *   • Loading indicator           (variant="pulse")
 *   • Error page hero             (variant="solid", size massive)
 *   • Section decoration          (variant="outline", positioned absolute)
 *
 * All variants are theme-aware via CSS variables.
 */

interface BrandDropProps {
  className?: string;
  size?: number | string;
  /**
   * solid     — full color (red drop, white pulse, yellow spark)
   * outline   — single-color stroke using currentColor
   * watermark — very low opacity, for backgrounds
   * pulse     — animated drop for loading states
   */
  variant?: "solid" | "outline" | "watermark" | "pulse";
  /** When true, the spark and pulse line are hidden — pure drop silhouette */
  silhouette?: boolean;
}

export function BrandDrop({
  className = "",
  size = 48,
  variant = "solid",
  silhouette = false,
}: BrandDropProps) {
  const isWatermark = variant === "watermark";
  const isOutline = variant === "outline";
  const isPulse = variant === "pulse";

  // Color logic per variant
  const dropFill = isOutline
    ? "none"
    : isWatermark
    ? "rgb(var(--brand))"
    : "rgb(var(--brand))";

  const dropStroke = isOutline ? "currentColor" : "none";
  const pulseStroke = isOutline
    ? "currentColor"
    : isWatermark
    ? "rgb(var(--brand-ink))"
    : "rgb(var(--brand-ink))";
  const sparkColor = isOutline ? "currentColor" : "rgb(var(--accent))";

  const opacity = isWatermark ? 0.06 : 1;

  return (
    <svg
      width={size}
      height={typeof size === "number" ? Math.round(size * (56 / 48)) : undefined}
      viewBox="0 0 48 56"
      className={`${className} ${isPulse ? "brand-drop-pulse" : ""}`}
      style={{ opacity }}
      aria-hidden
    >
      {/* DROP */}
      <path
        d="M 24 4
           C 14 16, 8 26, 8 34
           C 8 44, 15 52, 24 52
           C 33 52, 40 44, 40 34
           C 40 26, 34 16, 24 4 Z"
        fill={dropFill}
        stroke={dropStroke}
        strokeWidth={isOutline ? 2.5 : 0}
      />

      {!silhouette && (
        <>
          {/* SPARK at the top tip */}
          <circle cx="24" cy="6" r="3" fill={sparkColor} opacity={isOutline ? 0 : 0.4} />
          <circle cx="24" cy="6" r="1.6" fill={sparkColor} />

          {/* PULSE waveform cut through the drop */}
          <path
            d="M 11 34 L 16 34 L 18 28 L 20 40 L 23 22 L 26 40 L 29 30 L 31 34 L 37 34"
            fill="none"
            stroke={pulseStroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Heart pulse dot */}
          <circle cx="23" cy="22" r="1.6" fill={sparkColor} />
        </>
      )}
    </svg>
  );
}

/**
 * BrandDropFloat — multiple drops drifting slowly as a background element.
 * Use absolutely positioned inside relative parents.
 */
export function BrandDropField({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <BrandDrop
        variant="watermark"
        size={320}
        className="absolute -top-20 -right-20 brand-drop-float-1"
      />
      <BrandDrop
        variant="watermark"
        size={220}
        className="absolute top-1/3 -left-10 brand-drop-float-2"
        silhouette
      />
      <BrandDrop
        variant="watermark"
        size={160}
        className="absolute bottom-10 right-1/3 brand-drop-float-3"
      />
    </div>
  );
}
