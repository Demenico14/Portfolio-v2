import Link from "next/link";
import { SERVICES } from "@/lib/services";

const pageLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#projects" },
  { label: "Rattle Road", href: "/rattleroad" },
  { label: "Why MDL", href: "/#why-mdl" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const linkClass = "text-[0.92rem] text-ink/65 transition-colors duration-150 hover:text-ink";

export default function SiteFooter() {
  return (
    <footer data-nav-theme="light" className="bg-canvas px-3 pb-3 text-ink sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[90rem] overflow-hidden rounded-[32px] bg-white px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Online before
              <br />
              you know it
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2 lg:col-start-7">
            <p className="mono-label text-[11px] text-ink/45">Pages</p>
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
            <p className="mono-label text-[11px] text-ink/45">Services</p>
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
            <p className="mono-label text-[11px] text-ink/45">Legal</p>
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

        <Link href="/" aria-label="Modern Digital Labs, back to top" className="mt-16 block select-none overflow-hidden">
          <span className="display block whitespace-nowrap pb-[0.1em] text-[min(10.4vw,9.6rem)] font-medium leading-[0.9] tracking-[-0.06em] text-ink">
            Modern Digital Labs
          </span>
        </Link>

        <div className="flex flex-col gap-2 border-t border-ink/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-[10px] text-ink/55">&copy; 2026 Modern Digital Labs. All rights reserved.</p>
          <p className="mono-label text-[10px] text-ink/55">Harare, Zimbabwe</p>
        </div>
      </div>
    </footer>
  );
}
