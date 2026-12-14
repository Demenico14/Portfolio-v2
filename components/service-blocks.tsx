import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceFaq } from "@/lib/services";
import { whatsappLink } from "@/lib/whatsapp";

/** Shared building blocks for /services pages. Server-rendered so every word is in the HTML. */

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="font-body flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.08em] text-char sm:text-sm">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-tangerine">/</span>}
            {item.href ? (
              <Link href={item.href} className="opacity-70 transition-opacity hover:opacity-100">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
        dark ? "bg-char text-white" : "bg-tangerine text-white"
      }`}
    >
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}

// A loop drawn in the corner of the hero.
const HERO_LOOP = "M360 40C160 90 120 300 250 360C360 410 380 250 280 220C160 185 100 420 360 560";

/** Blush hero with a giant tangerine headline. */
export function ServiceHero({
  crumbs,
  title,
  intro,
  whatsapp,
  refCode,
}: {
  crumbs: { name: string; href?: string }[];
  title: string;
  intro: string;
  whatsapp: string;
  refCode: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-blush px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
      <svg className="pointer-events-none absolute -right-20 top-16 -z-10 hidden h-[85%] w-auto md:block" viewBox="0 0 380 620" fill="none" aria-hidden="true">
        <path d={HERO_LOOP} stroke="var(--tangerine)" strokeWidth={26} strokeLinecap="round" />
      </svg>
      <Breadcrumbs items={crumbs} />
      <h1 className="font-display mt-8 max-w-6xl text-balance text-[clamp(3rem,8.4vw,7.6rem)] uppercase leading-[0.86] text-tangerine">
        {title}
      </h1>
      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="font-body max-w-xl text-lg leading-relaxed text-char/80">{intro}</p>
        <div className="font-body flex flex-wrap gap-2">
          <a
            href={whatsappLink(whatsapp, refCode)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-char py-1.5 pl-6 pr-1.5 text-sm font-medium text-white"
          >
            Get a quote
            <Arrow />
          </a>
          <Link href="/#contact" className="inline-flex items-center rounded-full bg-[#FFF8F4] px-6 py-3 text-sm font-medium text-char transition-colors hover:bg-tangerine hover:text-white">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

/** FAQ as native <details> chat bubbles, so answers are in the HTML and open without JavaScript. */
export function FaqList({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <ul className="font-body flex flex-col gap-4">
      {faqs.map(({ q, a }) => (
        <li key={q}>
          <details className="group">
            <summary className="inline-block cursor-pointer list-none rounded-[22px] rounded-bl-md border-2 border-transparent bg-blush px-5 py-3.5 text-left transition-colors group-open:border-tangerine hover:border-tangerine/40 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-medium text-char md:text-lg">{q}</h3>
            </summary>
            <div className="flex justify-end pt-3">
              <p className="max-w-[34rem] rounded-[22px] rounded-br-md border-2 border-peach bg-[#FFF8F4] px-5 py-4 text-[0.98rem] leading-relaxed text-char/85">{a}</p>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function ServiceRow({ href, name, summary }: { href: string; name: string; summary: string }) {
  return (
    <li className="border-b-2 border-char/10 transition-colors hover:border-tangerine">
      <Link href={href} className="group grid items-center gap-3 py-6 md:grid-cols-12 md:gap-8">
        <span className="font-display text-[clamp(2rem,4.6vw,3.8rem)] uppercase leading-[0.9] text-char transition-colors duration-200 group-hover:text-tangerine md:col-span-6">
          {name}
        </span>
        <span className="font-body leading-relaxed text-char/70 md:col-span-5">{summary}</span>
        <span className="hidden justify-self-end md:col-span-1 md:block">
          <Arrow />
        </span>
      </Link>
    </li>
  );
}

/** Closing call to action on a tangerine slab. */
export function QuoteBand({ title, body, whatsapp, refCode }: { title: string; body: string; whatsapp: string; refCode: string }) {
  return (
    <section className="bg-cream px-3 pb-3">
      <div className="font-body grid gap-10 rounded-[28px] bg-tangerine px-6 py-16 text-cream sm:px-12 sm:py-20 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-balance text-[clamp(2.6rem,6vw,5.4rem)] uppercase leading-[0.88] lg:col-span-7">{title}</h2>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lg leading-relaxed">{body}</p>
          <a
            href={whatsappLink(whatsapp, refCode)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-char py-1.5 pl-6 pr-1.5 text-sm font-medium text-white"
          >
            Chat on WhatsApp
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
