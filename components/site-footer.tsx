import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Rattle Road", href: "/rattleroad" },
  { label: "FAQ", href: "/#faq" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const linkClass = "text-[0.95rem] text-cream transition-opacity duration-150 hover:opacity-70";

// Faint loops scribbled across the slab.
const SCRIBBLE =
  "M-50 120C150 20 260 240 140 300C40 350 120 470 260 420C420 360 380 160 560 140C760 120 700 380 880 380C1040 380 1040 180 1200 200C1360 220 1320 420 1500 380";

export default function SiteFooter() {
  return (
    <footer id="contact" data-nav-theme="dark" className="font-body relative overflow-hidden bg-tangerine px-5 pt-20 text-cream sm:px-8 sm:pt-28">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d={SCRIBBLE} stroke="var(--cream)" strokeWidth={22} strokeLinecap="round" />
        <path d={SCRIBBLE} transform="translate(0 300)" stroke="var(--cream)" strokeWidth={22} strokeLinecap="round" />
      </svg>

      <div className="relative mx-auto grid max-w-[90rem] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-display text-[clamp(3.2rem,7.4vw,6.4rem)] leading-[0.92]" style={{ fontVariationSettings: '"wdth" 85, "opsz" 96', fontWeight: 700 }}>
            Seen enough?
            <br />
            Let&apos;s talk.
          </p>
          <a
            href={whatsappLink("Hi Modern Digital Labs, I'd like to talk about a project.", "footer")}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-char py-1.5 pl-6 pr-1.5 text-sm font-medium text-white"
          >
            Let&apos;s talk on WhatsApp
            <span className="grid h-9 w-9 place-items-center rounded-full bg-tangerine transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
          <dl className="mt-12 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-cream/75">WhatsApp</dt>
              <dd className="mt-1 text-lg">{WHATSAPP_DISPLAY}</dd>
            </div>
            <div>
              <dt className="text-sm text-cream/75">Studio</dt>
              <dd className="mt-1 text-lg">Harare, Zimbabwe</dd>
            </div>
          </dl>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <p className="text-sm text-cream/75">Pages</p>
          <ul className="mt-4 space-y-2">
            {pageLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-2">
          <p className="text-sm text-cream/75">Services</p>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal navigation" className="lg:col-span-2">
          <p className="text-sm text-cream/75">Legal</p>
          <ul className="mt-4 space-y-2">
            {legalLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://trafficpeak.io" className={linkClass}>
                Boost Your Website Traffic with TrafficPeak
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="relative mx-auto mt-20 flex max-w-[90rem] flex-col gap-2 text-xs text-cream/80 sm:flex-row sm:justify-between">
        <p>&copy; 2026 Modern Digital Labs. All rights reserved.</p>
        <p>Handmade in Harare. Well, digitally.</p>
      </div>

      <Link href="/" aria-label="Modern Digital Labs, back to top" className="relative -mx-5 mt-4 block select-none overflow-hidden sm:-mx-8">
        <span className="font-display block whitespace-nowrap text-center text-[10.6vw] uppercase leading-[0.8] text-cream">
          Modern Digital Labs
        </span>
      </Link>
    </footer>
  );
}
