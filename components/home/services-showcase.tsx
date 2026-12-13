"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { SERVICES } from "@/lib/services";
import { SERVICE_CARDS } from "@/lib/showcase";
import WordReveal from "@/components/home/word-reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The five services as a scrolling list beside a sticky stage.
 * The 3D icon on the stage swaps, spinning in, as each service reaches the middle of the screen.
 */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(SERVICES.length - 1, Math.max(0, Math.floor(v * SERVICES.length))));
  });
  const card = SERVICE_CARDS[active];

  return (
    <section id="services" className="bg-canvas pb-24 text-ink md:pb-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <WordReveal
          text="Everything it takes to get you online"
          className="max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.045em]"
        />

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
          {/* Sticky stage */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24 aspect-square overflow-hidden rounded-[32px] bg-[radial-gradient(80%_70%_at_50%_45%,#ffffff_0%,#e4ecfa_70%,#d6e1f5_100%)]">
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(11_17_32/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(11_17_32/0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={card.id}
                  className="absolute inset-[12%]"
                  initial={{ opacity: 0, scale: 0.7, rotateY: -50, y: 40 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, rotateY: 40, y: -30 }}
                  transition={{ duration: 0.75, ease }}
                  style={{ transformPerspective: 900 }}
                >
                  <div className="float-idle size-full" style={{ animationDuration: "6s" }}>
                    <Image src={card.src} alt={card.alt} fill sizes="40vw" className="object-contain drop-shadow-[0_30px_40px_rgb(30_64_175/0.25)]" />
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                <span className="mono-label text-[11px] text-ink/50">
                  {String(active + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                </span>
                <div className="flex gap-1.5">
                  {SERVICES.map((s, i) => (
                    <span key={s.slug} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Rows */}
          <ol ref={list} className="lg:col-span-5 lg:col-start-8">
            {SERVICES.map((s, i) => (
              <li
                key={s.slug}
                className="flex min-h-[46svh] flex-col justify-center border-t border-ink/10 py-10 last:border-b lg:min-h-[70svh]"
              >
                <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[radial-gradient(80%_70%_at_50%_45%,#ffffff_0%,#e4ecfa_80%)] lg:hidden">
                  <Image src={SERVICE_CARDS[i].src} alt={SERVICE_CARDS[i].alt} fill sizes="90vw" className="object-contain p-[10%]" />
                </div>
                <p className="mono-label text-[11px] text-ink/45">{String(i + 1).padStart(2, "0")}</p>
                <h3
                  className={`display mt-3 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1] tracking-[-0.04em] transition-colors duration-500 ${
                    i === active ? "text-ink" : "lg:text-ink/30"
                  }`}
                >
                  {s.name}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink/65">{s.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.includes.slice(0, 3).map((inc) => (
                    <li key={inc.title} className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-[0.8rem] text-ink/70">
                      {inc.title}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="group mt-7 inline-flex w-fit items-center gap-2 text-[0.92rem] font-medium">
                  <span className="relative">
                    Learn more
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-300 group-hover:scale-x-0" />
                  </span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
