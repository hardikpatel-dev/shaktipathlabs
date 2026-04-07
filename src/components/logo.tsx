/**
 * ============================================================
 *  SHAKTIPATHLABS — BRAND MARK (distilled)
 * ============================================================
 *
 *  CONCEPT — "Vital Drop"
 *
 *  A single bold drop silhouette in brand red, with a pulse
 *  waveform cutting horizontally through its center as
 *  negative space, and a small yellow accent at the very
 *  top representing the spark of Shakti (energy / vitality).
 *
 *  DISTILLATION PRINCIPLES APPLIED
 *    • Removed: background container, gradient, inner border,
 *      highlight shine, inner stroke, secondary dot
 *    • Kept:    drop (pathology), pulse (vitals), spark (Shakti)
 *    • Result:  3 elements instead of 7
 *
 *  BENEFITS
 *    • Reads at 16×16 favicon size
 *    • Works on any background (no container required)
 *    • Single dominant red shape — bold brand color usage
 *    • Yellow spark provides one moment of accent contrast
 *    • All colors driven by CSS variables — theme-reactive
 * ============================================================
 */

interface LogoProps {
  className?: string;
  size?: number;
  /**
   * "default" — drop + pulse + spark, full color
   * "mono"    — single-color silhouette using currentColor
   * "framed"  — with subtle red rounded square (legacy, for icons)
   */
  variant?: "default" | "mono" | "framed";
}

export function Logo({
  className = "",
  size = 44,
  variant = "default",
}: LogoProps) {
  if (variant === "mono") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 56"
        className={className}
        aria-label="Shaktipathlabs"
      >
        <DropAndPulse mono />
      </svg>
    );
  }

  if (variant === "framed") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        className={className}
        aria-label="Shaktipathlabs"
      >
        <rect x="3" y="3" width="50" height="50" rx="6" fill="rgb(var(--brand))" />
        <g transform="translate(4, 0)">
          <DropAndPulse inFrame />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 56"
      className={className}
      aria-label="Shaktipathlabs"
    >
      <DropAndPulse />
    </svg>
  );
}

/**
 * The drop is the entire mark.
 * Pulse waveform cuts through as a thicker stroke in accent color.
 * A tiny spark sits at the top tip — the only secondary element.
 */
function DropAndPulse({
  mono = false,
  inFrame = false,
}: {
  mono?: boolean;
  inFrame?: boolean;
}) {
  const dropFill = mono
    ? "currentColor"
    : inFrame
    ? "rgb(var(--brand-ink))"
    : "rgb(var(--brand))";

  const pulseStroke = mono
    ? "currentColor"
    : inFrame
    ? "rgb(var(--brand))"
    : "rgb(var(--brand-ink))";

  const pulseAccent = mono
    ? "currentColor"
    : "rgb(var(--accent))";

  return (
    <g>
      {/* === DROP === */}
      {/* Bold, slightly elongated teardrop. The hero shape. */}
      <path
        d="M 24 4
           C 14 16, 8 26, 8 34
           C 8 44, 15 52, 24 52
           C 33 52, 40 44, 40 34
           C 40 26, 34 16, 24 4 Z"
        fill={dropFill}
      />

      {/* === SPARK === */}
      {/* Yellow halo at the top tip — represents "Shakti" energy.
          Without this, the drop is just a drop. With it, it's vital. */}
      {!mono && (
        <>
          <circle cx="24" cy="6" r="3" fill={pulseAccent} opacity="0.4" />
          <circle cx="24" cy="6" r="1.6" fill={pulseAccent} />
        </>
      )}

      {/* === PULSE === */}
      {/* Heart-rate waveform cut through the drop horizontally.
          Negative space contrast — reads as a vital sign. */}
      <g
        transform="translate(0, 0)"
        fill="none"
        stroke={pulseStroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 11 34 L 16 34 L 18 28 L 20 40 L 23 22 L 26 40 L 29 30 L 31 34 L 37 34" />
      </g>

      {/* Small yellow accent on the apex of the pulse — the heartbeat */}
      {!mono && (
        <circle cx="23" cy="22" r="1.6" fill={pulseAccent} />
      )}
    </g>
  );
}

// ============================================================
//  WORDMARK — dual-font construction
// ============================================================
//  "Shakti"     → Fraunces italic bold (brand serif, opsz-aware)
//                 carries the heritage / spiritual gravitas of the name
//  "pathlabs"   → Plus Jakarta Sans bold (modern medical clarity)
//                 grounds the brand in contemporary diagnostics
//
//  This dual-font construction is the brand's typographic identity.
//  Same trick used by Spotify, Stripe, Mercury — pairing serif + sans
//  in one wordmark creates instant character.
// ============================================================

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`leading-none ${className}`}>
      <p className="leading-[0.9] flex items-baseline">
        <span
          className="font-brand italic font-bold text-[26px] text-ink tracking-[-0.02em]"
          style={{ fontVariationSettings: '"opsz" 14, "SOFT" 50' }}
        >
          Shakti
        </span>
        <span className="font-display font-extrabold text-[19px] text-brand tracking-[-0.025em] ml-[1px]">
          pathlabs
        </span>
      </p>
      <p className="text-[9px] uppercase tracking-[0.16em] text-muted mt-1.5 font-semibold flex items-center gap-1.5">
        <span>Diagnostics</span>
        <span className="inline-block w-3 h-px bg-accent" />
        <span>Est. 1998</span>
      </p>
    </div>
  );
}
