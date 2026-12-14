"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const LINKS = [
  { name: "Services", href: "/services", mobile: true },
  { name: "Work", href: "/#work", mobile: false },
  { name: "About", href: "/about", mobile: true },
];

/** Pill links left, wordmark centre, hours and a "Let's talk" pill right. Shared by every page. */
export function HeroHeader() {
  return (
    <header className="font-body pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative flex items-center justify-between gap-2">
        <nav aria-label="Main" className="pointer-events-auto flex items-center gap-1.5">
          {LINKS.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              className={`group relative overflow-hidden rounded-full bg-[#FFF8F4] px-3.5 py-2 text-[0.8rem] font-medium text-char shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:px-5 sm:py-2.5 sm:text-sm ${l.mobile ? "" : "hidden md:block"}`}
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-tangerine transition-transform duration-300 ease-out group-hover:translate-y-0" />
              <span className="relative transition-colors duration-300 group-hover:text-white">{l.name}</span>
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="Modern Digital Labs, home"
          className="pointer-events-auto absolute left-1/2 -translate-x-1/2 font-display text-[1.7rem] leading-none tracking-[0.02em] text-tangerine sm:text-[2.3rem]"
        >
          MDL
        </Link>

        <div className="pointer-events-auto flex items-center justify-end gap-5">
          <p className="hidden text-right text-[0.8rem] font-medium leading-tight text-char lg:block">
            Monday–Friday
            <br />
            08:00 – 17:00
          </p>
          <a
            href={whatsappLink("Hi Modern Digital Labs, I'd like to talk about a project.", "header")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-char p-1.5 text-sm font-medium text-white sm:pl-5"
          >
            <span className="hidden sm:inline">Let&apos;s talk</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-tangerine transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:hidden">Let&apos;s talk on WhatsApp</span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default HeroHeader;
