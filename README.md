# Shaktipathlabs

A production-grade pathology lab booking platform — distinctive editorial design, full booking flow, dynamic theming, mock auth & payments. Built with Next.js 15, Tailwind CSS, Zustand, and React Icons.

## What's inside

### Pages
- `/` — Editorial home (hero, search booking widget, marquee, categories, packages, how it works, popular tests, quality manifesto, testimonials, CTA)
- `/tests` — Tests catalog with live search, category chips, sort
- `/tests/[slug]` — Test detail with sticky price card, prep, who-needs, related tests
- `/packages` — Curated health packages with featured center
- `/packages/[slug]` — Package detail with grouped includes
- `/book/home-collection` — 3-step home collection wizard
- `/book/agent` — Phlebotomist callback request
- `/cart` — Full cart with quantity controls
- `/checkout` — Address + UPI/Card/COD payment with mock gateway
- `/checkout/success` — Order confirmation
- `/login` & `/signup` — Editorial split-screen auth with mock backend
- `/report` — Download report with Lab ID + PIN
- `/enquiry` — Multi-type enquiry form (general, corporate, doctor, franchise, press)
- `/about` — Brand story + 6-point quality manifesto
- `/dashboard` — Patient dashboard with stats, orders, report downloads (auth-gated)
- `/not-found` — Custom 404

### Features
- **Dynamic theme system** — 4 palettes (Shakti Red default, Clinical Teal, Midnight, Heritage). Switchable at runtime via header swatch dropdown, persisted to localStorage. All colors driven by CSS variables, not hardcoded.
- **Cart** — Zustand store with persist middleware, drawer + dedicated cart page, quantity controls, savings calculation
- **Auth** — Mock context-based auth (login/signup/logout), persists user, route protection on dashboard
- **Toaster** — Lightweight toast system with success/error/info variants
- **Fully responsive** — Mobile-first, fluid type via `clamp()`, grid breaks intentionally on smaller screens (no critical functionality hidden)
- **Accessibility** — Focus-visible rings, ARIA labels on icon buttons, semantic HTML, reduced-motion media query, dialog roles
- **Performance** — Next.js App Router, font subsets via `next/font`, optimized package imports, static generation for test/package pages, image remote patterns configured
- **SEO** — Per-page metadata, Open Graph, descriptive titles

### Design philosophy
This is **not a generic AI template**. Specific choices:
- **Typography**: Fraunces (editorial serif) + Manrope (modern sans). Avoids Inter/Roboto.
- **Layout**: Asymmetric two-column hero, grid-breaking marquee, varied card sizes, intentional negative space, oversized decorative numbers, italicized callouts.
- **Color**: Crimson + golden yellow (lab heritage red), tinted neutrals (warm ivory, not pure white), deep brand red on the dark hero. No purple/cyan gradients.
- **No AI fingerprints**: No glassmorphism, no uniform icon-card grids, no center-everything, no metric-template hero, no monospace-as-tech shorthand.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, RSC) |
| Styling | Tailwind CSS 3 + CSS variables |
| State | Zustand (cart, toasts) + React Context (auth, theme) |
| Icons | react-icons (Heroicons + FontAwesome) |
| Fonts | Google Fonts via `next/font` |
| Type | TypeScript (strict) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

For production:
```bash
npm run build
npm start
```

## Project structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── (marketing)/          # Home, About...
│   ├── tests/                # Tests catalog & details
│   ├── packages/             # Packages catalog & details
│   ├── book/                 # Home collection & agent flows
│   ├── cart/                 # Cart page
│   ├── checkout/             # Checkout + success
│   ├── login/ signup/        # Auth
│   ├── report/               # Download report
│   ├── dashboard/            # Patient dashboard
│   ├── enquiry/              # Enquiry form
│   ├── globals.css           # Theme tokens, base, components
│   └── layout.tsx            # Root layout + providers
├── components/               # Header, Footer, Cards, Drawer, Theme, Toaster
├── lib/                      # Contexts (theme, auth) + stores (cart, toast)
└── data/                     # Mock data (tests, packages, cities)
```

## Theming

Switch palette at runtime via the swatch icon in the header. To add a new theme:

1. Add a `[data-theme="your-name"]` block in `src/app/globals.css` with brand/bg/ink CSS variables
2. Add an entry in the `THEMES` array in `src/lib/theme-context.tsx`
3. That's it — every component inherits automatically

## What to wire next (production)

The build is feature-complete with mocked backends. To go live:
- Replace `auth-context.tsx` mock with NextAuth.js or your auth backend
- Replace mock payment in `checkout/page.tsx` with Razorpay/Stripe
- Move `data/tests.ts` to a real CMS / database (Sanity, Postgres)
- Add `/api/` route handlers for booking, enquiry, report fetch
- Hook up SMS/email via Twilio/Resend
- Add rate limiting on enquiry form
- Configure analytics (Plausible/PostHog)

## License

Built for Shaktipathlabs. All rights reserved.
