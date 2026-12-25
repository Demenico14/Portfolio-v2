"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import PopPill from "./pop-pill";

const WORKS = [
  {
    name: "CEAZ",
    tag: "Client website · Catering Employers' Association of Zimbabwe",
    href: "https://ceaz.co.zw",
    external: true,
    wide: true,
    image: "/work/ceaz.jpg",
    icon: null,
    alt: "Homepage of the Catering Employers' Association of Zimbabwe website",
  },
  {
    name: "Rattle Road",
    tag: "Mobile game",
    href: "/rattleroad",
    external: false,
    wide: false,
    image: "/rattleroad/02_victoria_falls.jpg",
    icon: "/rattleroad/icon.png",
    alt: "Rattle Road: driving past Victoria Falls",
  },
  {
    name: "Chirimwa",
    tag: "AI & agriculture",
    href: "https://chirimwa.co.zw",
    external: true,
    wide: false,
    image: null,
    icon: null,
    alt: "",
  },
];

function Arrow() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-tangerine text-white transition-transform duration-300 group-hover:rotate-45">
      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

/** Selected works grid, then the "there's more" call to action. */
export default function Works() {
  return (
    <section id="work" className="scroll-mt-20 bg-cream pb-28 pt-24 sm:pb-40 sm:pt-32">
      <div className="relative mb-12 px-4 sm:mb-16 sm:px-6">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:absolute sm:left-6 sm:top-2 sm:text-sm">
          Featured projects
        </p>
        <h2 className="font-display mt-4 text-center text-[clamp(3.2rem,9vw,7.5rem)] uppercase leading-[0.86] text-char sm:mt-0">
          Selected
          <br />
          works
        </h2>
      </div>

      <ul className="grid gap-3 px-3 md:grid-cols-2">
        {WORKS.map((w, i) => {
          const Wrapper = w.external ? "a" : Link;
          return (
            <motion.li
              key={w.name}
              className={w.wide ? "md:col-span-2" : ""}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            >
              <Wrapper
                href={w.href}
                {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block"
              >
                <div className={`relative overflow-hidden rounded-2xl bg-tangerine ${w.wide ? "aspect-[4/3.3] md:aspect-[2/1]" : "aspect-[4/3.3]"}`}>
                  {w.image ? (
                    <Image
                      src={w.image}
                      alt={w.alt}
                      fill
                      sizes={w.wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.04] md:object-center"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <span className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-none text-cream">Chirimwa</span>
                      <span className="font-body rounded-full bg-char px-5 py-2.5 text-sm font-medium text-white">
                        AI crop yield &amp; disease prediction
                      </span>
                      <span className="font-body text-sm text-cream/80">1st prize, POTRAZ-NUST ICT Symposium 2026</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4 px-1 pb-2 pt-4">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-blush">
                    {w.icon ? (
                      <Image src={w.icon} alt="" fill sizes="48px" className="object-cover" />
                    ) : (
                      <span className="font-display text-2xl text-tangerine">{w.name[0]}</span>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] uppercase leading-none text-char">{w.name}</h3>
                    <p className="font-body mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-tangerine">{w.tag}</p>
                  </div>
                  <Arrow />
                </div>
              </Wrapper>
            </motion.li>
          );
        })}
      </ul>

      {/* There's more */}
      <div className="relative mx-auto mt-28 max-w-5xl px-5 text-center sm:mt-40">
        <h2 className="font-display text-[clamp(2.8rem,8vw,6.8rem)] uppercase leading-[0.88] text-tangerine">
          Your project
          <br />
          could be the
          <br />
          next one here.
        </h2>
        <span className="absolute left-[8%] top-[46%] sm:left-[14%]">
          <PopPill rotate={-6}>Websites</PopPill>
        </span>
        <span className="absolute right-[4%] top-[18%] sm:right-[12%]">
          <PopPill rotate={5} delay={0.12}>Web apps</PopPill>
        </span>
        <span className="absolute bottom-[30%] right-[10%] sm:right-[20%]">
          <PopPill rotate={-3} delay={0.24} tone="orange">Hosting &amp; domains</PopPill>
        </span>
        <a
          href={whatsappLink("Hi Modern Digital Labs, I have a project in mind.", "home-works")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body group mt-12 inline-flex items-center gap-3 rounded-full bg-char py-1.5 pl-6 pr-1.5 text-sm font-medium text-white sm:text-base"
        >
          Start on WhatsApp
          <Arrow />
        </a>
      </div>
    </section>
  );
}
