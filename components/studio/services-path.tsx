"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { SERVICES } from "@/lib/services";
import { SERVICE_CARDS } from "@/lib/showcase";

// A winding road from top right to bottom left, passing each service in turn.
const ROAD =
  "M820 0C860 90 900 140 760 190C560 260 180 220 160 360C140 500 760 470 820 600C880 730 300 720 200 840C100 960 640 960 760 1060C860 1150 520 1200 120 1240";

// Where each stop sits on the page (percent of the section), alternating sides.
const STOPS = [
  { top: "9%", align: "right" },
  { top: "28%", align: "left" },
  { top: "47%", align: "right" },
  { top: "66%", align: "left" },
  { top: "84%", align: "right" },
] as const;

const ICON_FOR: Record<string, string> = {
  "website-development": "website",
  "web-applications": "web-app",
  "web-hosting": "hosting",
  "domain-registration": "domains",
  "maintenance-support": "maintenance",
};

/** Services strung along an orange line that draws itself as you scroll. */
export default function ServicesPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const draw = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.3 });

  return (
    <section id="services" className="scroll-mt-20 overflow-hidden bg-cream pb-24 pt-10 sm:pb-32">
      <div className="relative mb-6 px-4 sm:px-6">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:absolute sm:left-6 sm:top-2 sm:text-sm">
          Our services
        </p>
        <h2 className="font-display mt-4 text-[clamp(3.2rem,9vw,7.5rem)] uppercase leading-[0.86] text-char sm:mt-0 sm:pl-[22%]">
          This is
          <br />
          what we do
        </h2>
      </div>

      <div ref={ref} className="relative mx-auto h-[1500px] max-w-6xl sm:h-[1700px]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 1240"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path d={ROAD} stroke="var(--peach)" strokeOpacity={0.45} strokeWidth={10} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          <motion.path
            d={ROAD}
            stroke="var(--tangerine)"
            strokeWidth={10}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            style={{ pathLength: draw }}
          />
        </svg>

        <ol>
          {SERVICES.map((s, i) => {
            const stop = STOPS[i % STOPS.length];
            const icon = SERVICE_CARDS.find((c) => c.id === ICON_FOR[s.slug]);
            const right = stop.align === "right";
            return (
              <li
                key={s.slug}
                className={`absolute w-[92%] px-2 sm:w-[62%] ${right ? "right-0 text-right" : "left-0"}`}
                style={{ top: stop.top }}
              >
                <Link href={`/services/${s.slug}`} className="group inline-block">
                  <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-center gap-3 ${right ? "flex-row-reverse" : ""}`}
                  >
                    {icon && (
                      <motion.span
                        initial={{ scale: 0, rotate: -30 }}
                        whileInView={{ scale: 1, rotate: right ? 8 : -8 }}
                        viewport={{ once: true, margin: "-15% 0px" }}
                        transition={{ type: "spring", stiffness: 420, damping: 16, delay: 0.08 }}
                        className="inline-block shrink-0"
                      >
                        <Image src={icon.src} alt="" width={120} height={120} className="h-16 w-16 mix-blend-multiply sm:h-24 sm:w-24" />
                      </motion.span>
                    )}
                    <h3 className="font-display bg-cream text-[clamp(2.4rem,6.4vw,5.6rem)] uppercase leading-[0.86] text-tangerine transition-colors group-hover:text-char">
                      {s.name}
                    </h3>
                  </motion.span>
                  <motion.span
                    initial={{ scale: 0, rotate: right ? 10 : -10 }}
                    whileInView={{ scale: 1, rotate: right ? 3 : -3 }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ type: "spring", stiffness: 440, damping: 18, delay: 0.16 }}
                    className={`font-body mt-3 inline-block max-w-[19rem] rounded-2xl border-2 border-tangerine bg-cream px-4 py-2.5 text-left text-sm leading-snug text-tangerine ${right ? "origin-right" : "origin-left"}`}
                  >
                    {s.summary}
                  </motion.span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
