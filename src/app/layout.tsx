import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AppChrome } from "@/components/app-chrome";

// Display: Plus Jakarta Sans — modern, clinical-credible. Used for headlines.
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

// Body
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// LOGO ONLY: Fraunces — modern variable serif with italic + opsz + SOFT axes.
// Used exclusively for the "Shakti" half of the wordmark, never body text.
// This dual-font wordmark is what gives the brand its identity.
// Note: Variable fonts can't specify both `weight` and `axes` — omit weight.
const brandSerif = Fraunces({
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
  style: ["italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Shaktipathlabs — Diagnostics Reimagined",
  description:
    "Shaktipathlabs offers 3000+ tests, full-body health checkups, home sample collection and instant digital reports. NABL-accredited pathology you can trust.",
  keywords: [
    "pathology lab",
    "blood test",
    "health checkup",
    "home sample collection",
    "diagnostics",
    "Shaktipathlabs",
  ],
  openGraph: {
    title: "Shaktipathlabs",
    description:
      "Trusted diagnostics. Home collection. Reports in 24 hours.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="shakti-red"
      className={`${display.variable} ${manrope.variable} ${brandSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>
          <AppChrome>{children}</AppChrome>
        </Providers>
      </body>
    </html>
  );
}
