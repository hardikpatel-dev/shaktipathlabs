/**
 * Realistic Shaktipathlabs mobile app screen mockup.
 *
 * Pure inline SVG so it:
 *   • adapts to the active theme via CSS variables
 *   • looks identical on every device
 *   • adds zero network requests
 *
 * What it shows: status bar, greeting header, search, hero report
 * card with mini chart, quick-action grid, upcoming appointment,
 * bottom tab bar — i.e. the kind of dashboard a real patient
 * would see when they open the app.
 */

export function AppMockup({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 580"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Shaktipathlabs mobile app preview"
    >
      {/* ================================================
          BACKGROUND — soft gradient app canvas
          ================================================ */}
      <defs>
        <linearGradient id="app-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgb(var(--brand-soft))" stopOpacity="0.6" />
          <stop offset="0.4" stopColor="rgb(var(--bg))" />
          <stop offset="1" stopColor="rgb(var(--bg))" />
        </linearGradient>
        <linearGradient id="hero-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgb(var(--brand))" />
          <stop offset="1" stopColor="rgb(var(--brand-deep))" />
        </linearGradient>
        <linearGradient id="chart-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(var(--accent))" />
          <stop offset="1" stopColor="rgb(var(--brand-ink))" />
        </linearGradient>
      </defs>

      <rect width="280" height="580" fill="url(#app-bg)" />

      {/* ================================================
          STATUS BAR
          ================================================ */}
      <g transform="translate(0, 0)">
        <rect width="280" height="22" fill="rgb(var(--bg))" />
        <text x="20" y="15" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700" fill="rgb(var(--ink))">
          9:41
        </text>
        {/* signal */}
        <g transform="translate(220, 8)">
          <rect x="0" y="6" width="2" height="4" rx="0.5" fill="rgb(var(--ink))" />
          <rect x="3" y="4" width="2" height="6" rx="0.5" fill="rgb(var(--ink))" />
          <rect x="6" y="2" width="2" height="8" rx="0.5" fill="rgb(var(--ink))" />
          <rect x="9" y="0" width="2" height="10" rx="0.5" fill="rgb(var(--ink))" />
        </g>
        {/* wifi */}
        <g transform="translate(236, 6)" fill="rgb(var(--ink))">
          <path d="M 0 6 Q 6 0 12 6" fill="none" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 2 8 Q 6 4 10 8" fill="none" stroke="rgb(var(--ink))" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="6" cy="10" r="1" />
        </g>
        {/* battery */}
        <g transform="translate(252, 7)">
          <rect x="0" y="0" width="20" height="9" rx="2" fill="none" stroke="rgb(var(--ink))" strokeWidth="1" />
          <rect x="20" y="3" width="1.5" height="3" rx="0.5" fill="rgb(var(--ink))" />
          <rect x="2" y="2" width="14" height="5" rx="0.5" fill="rgb(var(--success))" />
        </g>
      </g>

      {/* ================================================
          HEADER — greeting + avatar
          ================================================ */}
      <g transform="translate(0, 32)">
        <text x="20" y="14" fontFamily="system-ui, sans-serif" fontSize="11" fill="rgb(var(--muted))">
          Good morning,
        </text>
        <text x="20" y="32" fontFamily="system-ui, sans-serif" fontSize="17" fontWeight="800" fill="rgb(var(--ink))">
          Hardik Patel
        </text>
        {/* notif bell */}
        <g transform="translate(220, 8)">
          <circle cx="14" cy="14" r="16" fill="rgb(var(--surface))" stroke="rgb(var(--border))" strokeWidth="1" />
          <path d="M 14 8 C 11 8, 9 10, 9 14 V 17 L 8 19 H 20 L 19 17 V 14 C 19 10, 17 8, 14 8 Z" fill="none" stroke="rgb(var(--ink))" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="19" cy="9" r="2.5" fill="rgb(var(--accent))" />
        </g>
        {/* avatar */}
        <g transform="translate(248, 8)">
          <circle cx="14" cy="14" r="14" fill="rgb(var(--brand))" />
          <text x="14" y="19" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" fill="rgb(var(--brand-ink))" textAnchor="middle">H</text>
        </g>
      </g>

      {/* ================================================
          SEARCH BAR
          ================================================ */}
      <g transform="translate(20, 80)">
        <rect width="240" height="40" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--border))" strokeWidth="1" />
        <circle cx="18" cy="20" r="6" fill="none" stroke="rgb(var(--muted))" strokeWidth="1.5" />
        <line x1="22" y1="24" x2="26" y2="28" stroke="rgb(var(--muted))" strokeWidth="1.5" strokeLinecap="round" />
        <text x="34" y="24" fontFamily="system-ui, sans-serif" fontSize="11" fill="rgb(var(--subtle))">
          Search 3,000+ tests
        </text>
      </g>

      {/* ================================================
          HERO CARD — Latest report with mini chart
          ================================================ */}
      <g transform="translate(20, 134)">
        <rect width="240" height="120" rx="6" fill="url(#hero-card)" />
        {/* decorative circles */}
        <circle cx="220" cy="-10" r="40" fill="rgb(var(--brand-ink))" opacity="0.06" />
        <circle cx="240" cy="120" r="50" fill="rgb(var(--brand-ink))" opacity="0.05" />

        <text x="16" y="22" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" fill="rgb(var(--accent))" letterSpacing="1">
          LATEST REPORT
        </text>
        <text x="16" y="42" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="700" fill="rgb(var(--brand-ink))">
          Shakti Advanced
        </text>
        <text x="16" y="56" fontFamily="system-ui, sans-serif" fontSize="9" fill="rgb(var(--brand-ink))" opacity="0.8">
          92 parameters · 12 Mar 2026
        </text>

        {/* status pill */}
        <g transform="translate(16, 68)">
          <rect width="60" height="18" rx="3" fill="rgb(var(--success))" opacity="0.25" />
          <circle cx="9" cy="9" r="2.5" fill="rgb(var(--success))" />
          <text x="16" y="13" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" fill="rgb(var(--brand-ink))">
            All normal
          </text>
        </g>

        {/* download chip */}
        <g transform="translate(16, 92)">
          <rect width="84" height="20" rx="4" fill="rgb(var(--brand-ink))" opacity="0.15" />
          <text x="42" y="14" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" fill="rgb(var(--brand-ink))" textAnchor="middle">
            ↓ Download PDF
          </text>
        </g>

        {/* mini line chart on the right */}
        <g transform="translate(140, 30)">
          <text x="0" y="-2" fontFamily="system-ui, sans-serif" fontSize="8" fill="rgb(var(--brand-ink))" opacity="0.7">
            HbA1c trend
          </text>
          <polyline
            points="0,40 12,32 24,38 36,22 48,26 60,12 72,18 84,8"
            fill="none"
            stroke="url(#chart-line)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* dots */}
          <circle cx="48" cy="26" r="2" fill="rgb(var(--accent))" />
          <circle cx="84" cy="8" r="2.5" fill="rgb(var(--accent))" stroke="rgb(var(--brand-ink))" strokeWidth="1" />
          {/* axis */}
          <line x1="0" y1="50" x2="84" y2="50" stroke="rgb(var(--brand-ink))" strokeOpacity="0.2" strokeWidth="0.8" />
        </g>
      </g>

      {/* ================================================
          QUICK ACTIONS — 4-column row
          ================================================ */}
      <g transform="translate(20, 270)">
        <text x="0" y="0" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700" fill="rgb(var(--ink))">
          Quick actions
        </text>

        {[
          { x: 0, label: "Book", icon: "+" },
          { x: 60, label: "Upload", icon: "↑" },
          { x: 120, label: "Reports", icon: "↓" },
          { x: 180, label: "Centres", icon: "📍" },
        ].map((a, i) => (
          <g key={i} transform={`translate(${a.x}, 12)`}>
            <rect width="50" height="56" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--border))" strokeWidth="1" />
            <rect x="13" y="10" width="24" height="24" rx="4" fill="rgb(var(--brand-soft))" />
            <text x="25" y="28" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="700" fill="rgb(var(--brand))" textAnchor="middle">
              {a.icon}
            </text>
            <text x="25" y="48" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600" fill="rgb(var(--ink))" textAnchor="middle">
              {a.label}
            </text>
          </g>
        ))}
      </g>

      {/* ================================================
          UPCOMING — appointment card
          ================================================ */}
      <g transform="translate(20, 360)">
        <text x="0" y="0" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700" fill="rgb(var(--ink))">
          Upcoming
        </text>

        <g transform="translate(0, 10)">
          <rect width="240" height="64" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--border))" strokeWidth="1" />

          {/* date block */}
          <rect x="12" y="12" width="42" height="42" rx="5" fill="rgb(var(--brand-soft))" />
          <text x="33" y="28" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700" fill="rgb(var(--brand-deep))" textAnchor="middle">
            APR
          </text>
          <text x="33" y="46" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="800" fill="rgb(var(--brand-deep))" textAnchor="middle">
            12
          </text>

          {/* details */}
          <text x="65" y="22" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700" fill="rgb(var(--ink))">
            Vitamin D + B12
          </text>
          <text x="65" y="36" fontFamily="system-ui, sans-serif" fontSize="9" fill="rgb(var(--muted))">
            Home pickup · 7:00 – 7:30 AM
          </text>

          {/* status pill */}
          <g transform="translate(65, 42)">
            <rect width="70" height="14" rx="3" fill="rgb(var(--accent-soft))" />
            <circle cx="8" cy="7" r="2" fill="rgb(var(--accent))" />
            <text x="14" y="10" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="700" fill="rgb(var(--ink))">
              Confirmed
            </text>
          </g>

          {/* chevron */}
          <g transform="translate(214, 28)" stroke="rgb(var(--muted))" strokeWidth="1.4" strokeLinecap="round" fill="none">
            <path d="M 0 -4 L 6 0 L 0 4" />
          </g>
        </g>
      </g>

      {/* ================================================
          HEALTH STAT MINI ROW
          ================================================ */}
      <g transform="translate(20, 450)">
        <text x="0" y="0" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="700" fill="rgb(var(--ink))">
          Health stats
        </text>

        {[
          { x: 0, label: "Heart", value: "72", unit: "bpm" },
          { x: 80, label: "Sugar", value: "98", unit: "mg/dL" },
          { x: 160, label: "BMI", value: "24.1", unit: "" },
        ].map((s, i) => (
          <g key={i} transform={`translate(${s.x}, 10)`}>
            <rect width="70" height="50" rx="6" fill="rgb(var(--surface))" stroke="rgb(var(--border))" strokeWidth="1" />
            <text x="10" y="18" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600" fill="rgb(var(--muted))">
              {s.label}
            </text>
            <text x="10" y="38" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="800" fill="rgb(var(--ink))">
              {s.value}
              <tspan fontSize="8" fontWeight="500" fill="rgb(var(--subtle))" dx="2">
                {s.unit}
              </tspan>
            </text>
          </g>
        ))}
      </g>

      {/* ================================================
          BOTTOM TAB BAR
          ================================================ */}
      <g transform="translate(0, 525)">
        <rect width="280" height="55" fill="rgb(var(--surface))" />
        <line x1="0" y1="0" x2="280" y2="0" stroke="rgb(var(--border))" strokeWidth="1" />

        {/* Home */}
        <g transform="translate(28, 12)">
          <path d="M 0 12 L 10 2 L 20 12 V 22 H 0 Z" fill="none" stroke="rgb(var(--brand))" strokeWidth="2" strokeLinejoin="round" />
          <text x="10" y="34" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="700" fill="rgb(var(--brand))" textAnchor="middle">Home</text>
        </g>

        {/* Tests */}
        <g transform="translate(86, 12)">
          <circle cx="10" cy="11" r="8" fill="none" stroke="rgb(var(--muted))" strokeWidth="2" />
          <line x1="16" y1="17" x2="22" y2="23" stroke="rgb(var(--muted))" strokeWidth="2" strokeLinecap="round" />
          <text x="10" y="34" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" fill="rgb(var(--muted))" textAnchor="middle">Tests</text>
        </g>

        {/* center add button */}
        <g transform="translate(140, 0)">
          <circle cx="0" cy="22" r="22" fill="rgb(var(--brand))" />
          <line x1="-8" y1="22" x2="8" y2="22" stroke="rgb(var(--brand-ink))" strokeWidth="3" strokeLinecap="round" />
          <line x1="0" y1="14" x2="0" y2="30" stroke="rgb(var(--brand-ink))" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Reports */}
        <g transform="translate(176, 12)">
          <rect x="2" y="2" width="16" height="20" rx="2" fill="none" stroke="rgb(var(--muted))" strokeWidth="2" />
          <line x1="6" y1="9" x2="14" y2="9" stroke="rgb(var(--muted))" strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="14" x2="14" y2="14" stroke="rgb(var(--muted))" strokeWidth="2" strokeLinecap="round" />
          <text x="10" y="34" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" fill="rgb(var(--muted))" textAnchor="middle">Reports</text>
        </g>

        {/* Profile */}
        <g transform="translate(232, 12)">
          <circle cx="10" cy="8" r="4" fill="none" stroke="rgb(var(--muted))" strokeWidth="2" />
          <path d="M 2 22 Q 2 14, 10 14 T 18 22" fill="none" stroke="rgb(var(--muted))" strokeWidth="2" strokeLinecap="round" />
          <text x="10" y="34" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" fill="rgb(var(--muted))" textAnchor="middle">Profile</text>
        </g>
      </g>
    </svg>
  );
}
