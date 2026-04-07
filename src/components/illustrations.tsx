/**
 * Inline SVG illustrations + background patterns.
 * All use brand CSS variables so they react to theme changes.
 */

export function PatternMolecules({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="mol" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="rgb(var(--brand))" strokeOpacity="0.08" strokeWidth="1">
            <circle cx="20" cy="30" r="6" />
            <circle cx="60" cy="20" r="4" />
            <circle cx="100" cy="40" r="5" />
            <circle cx="35" cy="80" r="4" />
            <circle cx="85" cy="90" r="6" />
            <line x1="20" y1="30" x2="60" y2="20" />
            <line x1="60" y1="20" x2="100" y2="40" />
            <line x1="35" y1="80" x2="85" y2="90" />
            <line x1="35" y1="80" x2="20" y2="30" />
            <line x1="85" y1="90" x2="100" y2="40" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mol)" />
    </svg>
  );
}

export function PatternDots({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="rgb(var(--brand))" fillOpacity="0.12" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  );
}

export function PatternWaves({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" preserveAspectRatio="none">
      <path d="M 0 100 Q 300 30 600 100 T 1200 100 L 1200 200 L 0 200 Z" fill="rgb(var(--brand))" fillOpacity="0.04" />
      <path d="M 0 130 Q 300 60 600 130 T 1200 130" fill="none" stroke="rgb(var(--brand))" strokeOpacity="0.12" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Custom flat illustration: home doorstep collection scene.
 * Shaktipathlabs brand palette baked in.
 */
export function IllustrationHomeCollection({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      {/* sky */}
      <rect width="480" height="220" fill="rgb(var(--accent-soft))" />
      {/* sun */}
      <circle cx="380" cy="80" r="36" fill="rgb(var(--accent))" opacity="0.9" />
      {/* ground */}
      <rect y="220" width="480" height="140" fill="rgb(var(--brand-soft))" />
      {/* house */}
      <g>
        <rect x="60" y="140" width="180" height="120" rx="4" fill="rgb(var(--surface))" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
        <polygon points="50,140 150,80 250,140" fill="rgb(var(--brand))" />
        <rect x="135" y="180" width="32" height="80" fill="rgb(var(--brand-deep))" />
        <circle cx="160" cy="220" r="2" fill="rgb(var(--accent))" />
        <rect x="80" y="160" width="30" height="30" fill="rgb(var(--accent-soft))" stroke="rgb(var(--brand-deep))" strokeWidth="1.5" />
        <rect x="190" y="160" width="30" height="30" fill="rgb(var(--accent-soft))" stroke="rgb(var(--brand-deep))" strokeWidth="1.5" />
      </g>
      {/* phlebotomist with bag */}
      <g transform="translate(280,150)">
        {/* body */}
        <rect x="20" y="40" width="40" height="60" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
        {/* head */}
        <circle cx="40" cy="22" r="16" fill="#f4c79d" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
        {/* hair */}
        <path d="M 24 16 Q 40 0 56 16 L 56 22 L 24 22 Z" fill="rgb(var(--brand-deep))" />
        {/* white coat collar */}
        <polygon points="30,40 40,55 50,40" fill="rgb(var(--brand))" />
        {/* legs */}
        <rect x="22" y="100" width="14" height="30" fill="rgb(var(--brand-deep))" />
        <rect x="44" y="100" width="14" height="30" fill="rgb(var(--brand-deep))" />
        {/* medical bag */}
        <rect x="62" y="68" width="28" height="22" rx="3" fill="rgb(var(--brand))" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
        <rect x="72" y="74" width="8" height="2" fill="rgb(var(--brand-ink))" />
        <rect x="75" y="71" width="2" height="8" fill="rgb(var(--brand-ink))" />
        <rect x="68" y="64" width="16" height="6" rx="2" fill="none" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
      </g>
      {/* path */}
      <path d="M 240 280 Q 290 270 340 280" stroke="rgb(var(--brand-deep))" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    </svg>
  );
}

export function IllustrationReport({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <rect width="320" height="240" fill="rgb(var(--brand-soft))" rx="12" />
      {/* phone */}
      <rect x="100" y="30" width="120" height="180" rx="14" fill="rgb(var(--surface))" stroke="rgb(var(--brand-deep))" strokeWidth="2" />
      <rect x="108" y="42" width="104" height="156" rx="4" fill="rgb(var(--bg))" />
      {/* report rows */}
      <rect x="116" y="52" width="88" height="6" rx="2" fill="rgb(var(--brand))" />
      <rect x="116" y="64" width="60" height="3" rx="1" fill="rgb(var(--subtle))" />
      <line x1="116" y1="80" x2="204" y2="80" stroke="rgb(var(--border))" />
      {/* chart */}
      <polyline points="116,140 130,120 145,130 160,100 175,110 190,90 204,95" fill="none" stroke="rgb(var(--brand))" strokeWidth="2" />
      {/* dots */}
      <circle cx="130" cy="120" r="3" fill="rgb(var(--accent))" />
      <circle cx="160" cy="100" r="3" fill="rgb(var(--accent))" />
      <circle cx="190" cy="90" r="3" fill="rgb(var(--accent))" />
      {/* status pill */}
      <rect x="116" y="158" width="56" height="14" rx="7" fill="rgb(var(--success))" opacity="0.2" />
      <text x="124" y="168" fontSize="9" fill="rgb(var(--success))" fontFamily="sans-serif">Normal ✓</text>
      <rect x="178" y="158" width="26" height="14" rx="7" fill="rgb(var(--accent))" opacity="0.3" />
      {/* notification */}
      <circle cx="220" cy="50" r="14" fill="rgb(var(--brand))" />
      <text x="216" y="55" fontSize="14" fill="rgb(var(--brand-ink))" fontFamily="serif">!</text>
    </svg>
  );
}

export function IllustrationLabFlask({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <circle cx="100" cy="100" r="90" fill="rgb(var(--accent-soft))" />
      {/* flask */}
      <path d="M 80 50 L 80 90 L 50 150 Q 50 170 70 170 L 130 170 Q 150 170 150 150 L 120 90 L 120 50" fill="rgb(var(--surface))" stroke="rgb(var(--brand-deep))" strokeWidth="3" strokeLinejoin="round"/>
      <rect x="78" y="44" width="44" height="8" rx="2" fill="rgb(var(--brand-deep))"/>
      {/* liquid */}
      <path d="M 65 130 L 135 130 L 145 150 Q 145 165 130 165 L 70 165 Q 55 165 55 150 Z" fill="rgb(var(--brand))"/>
      {/* bubbles */}
      <circle cx="85" cy="140" r="3" fill="rgb(var(--accent))"/>
      <circle cx="100" cy="148" r="2" fill="rgb(var(--accent))"/>
      <circle cx="115" cy="138" r="2.5" fill="rgb(var(--accent))"/>
      {/* steam */}
      <path d="M 92 30 Q 95 20 90 10 Q 85 5 92 0" fill="none" stroke="rgb(var(--brand))" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round"/>
      <path d="M 108 30 Q 105 20 110 10 Q 115 5 108 0" fill="none" stroke="rgb(var(--brand))" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round"/>
    </svg>
  );
}
