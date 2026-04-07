import Link from "next/link";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const COL = [
  {
    title: "Services",
    links: [
      ["/tests", "All Tests"],
      ["/packages", "Health Packages"],
      ["/book/home-collection", "Home Sample Collection"],
      ["/book/agent", "Book a Phlebotomist"],
      ["/radiology", "Radiology & Imaging"],
    ],
  },
  {
    title: "Patients",
    links: [
      ["/report", "Download Report"],
      ["/dashboard", "My Dashboard"],
      ["/enquiry", "Raise an Enquiry"],
      ["/locate", "Find a Centre"],
      ["/faq", "FAQs"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About Shaktipathlabs"],
      ["/about#quality", "Quality & Accreditation"],
      ["/careers", "Careers"],
      ["/press", "Press"],
      ["/blog", "Health Blog"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-fluid-xl bg-brand-deep text-brand-ink/90 overflow-hidden">
      {/* Decorative glyph */}
      <div className="absolute -right-20 -top-20 w-[560px] h-[560px] rounded-full border border-brand-ink/10 pointer-events-none" />
      <div className="absolute -right-40 -top-40 w-[720px] h-[720px] rounded-full border border-brand-ink/5 pointer-events-none" />

      <div className="container-x relative pt-fluid-xl pb-10">
        {/* Top — newsletter editorial */}
        <div className="grid lg:grid-cols-12 gap-10 pb-fluid-lg border-b border-brand-ink/10">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">
              · Health letter
            </p>
            <h2 className="font-display text-fluid-2xl leading-[1.05] max-w-2xl">
              Get one practical health insight from our pathologists,
              <em className="text-accent not-italic"> every Sunday morning.</em>
            </h2>
          </div>
          <NewsletterForm />
        </div>

        {/* Middle — columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-10 py-fluid-lg">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <Logo />
              <p className="font-display text-2xl text-brand-ink">
                Shaktipathlabs
              </p>
            </Link>
            <p className="text-sm text-brand-ink/70 max-w-sm leading-relaxed">
              A new-generation pathology network rooted in 25 years of clinical
              experience. NABL & CAP accredited, trusted by 2 million Indians.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <p className="flex items-center gap-3 text-brand-ink/80">
                <HiOutlinePhone className="text-accent" /> 1800-100-2000
              </p>
              <p className="flex items-center gap-3 text-brand-ink/80">
                <HiOutlineMail className="text-accent" /> care@shaktipathlabs.in
              </p>
              <p className="flex items-start gap-3 text-brand-ink/80">
                <HiOutlineLocationMarker className="text-accent mt-0.5" />
                <span>HQ: Lanka, Varanasi, UP 221005</span>
              </p>
            </div>
          </div>

          {COL.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-accent mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-brand-ink/80 hover:text-brand-ink hover:underline underline-offset-4"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.18em] text-accent mb-4">
              Follow
            </p>
            <div className="flex flex-wrap gap-2">
              {[FaFacebookF, FaInstagram, FaXTwitter, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-brand-ink/20 flex items-center justify-center hover:bg-accent hover:text-brand-deep hover:border-accent transition"
                  aria-label="Social"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-brand-ink/10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between text-xs text-brand-ink/60">
          <p>© {new Date().getFullYear()} Shaktipathlabs Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal/privacy" className="hover:text-brand-ink">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-brand-ink">Terms</Link>
            <Link href="/legal/refund" className="hover:text-brand-ink">Refund Policy</Link>
            <Link href="/sitemap" className="hover:text-brand-ink">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
