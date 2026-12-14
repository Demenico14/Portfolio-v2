"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useIntroDone } from "@/lib/intro";
import { SERVICE_CARDS } from "@/lib/showcase";
import PopPill from "./pop-pill";

const LINES = ["Websites", "worth", "bragging about"];

// Hand-drawn style loops that frame the headline.
const LOOP_LEFT = "M-60 80C160 40 240 260 110 330C-10 395 10 560 150 590C260 612 300 520 240 470";
const LOOP_RIGHT = "M360 40C160 90 120 300 250 360C360 410 380 250 280 220C160 185 100 420 360 560";

export default function StudioHero() {
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const loopY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const loopYRight = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const paradeX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section ref={ref} className="relative flex flex-col overflow-hidden bg-blush pt-28 sm:min-h-[100svh] sm:pt-28">
      {/* Loops */}
      <motion.svg
        style={{ y: loopY }}
        className="pointer-events-none absolute -left-24 top-[10%] hidden h-[58%] w-auto sm:-left-16 sm:block lg:-left-6"
        viewBox="0 0 300 700"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d={LOOP_LEFT}
          stroke="var(--tangerine)"
          strokeWidth={26}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
        />
      </motion.svg>
      <motion.svg
        style={{ y: loopYRight }}
        className="pointer-events-none absolute -right-20 top-[52%] h-[48%] w-auto sm:-right-10 sm:top-[18%] sm:h-[72%]"
        viewBox="0 0 380 620"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d={LOOP_RIGHT}
          stroke="var(--tangerine)"
          strokeWidth={26}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.18 }}
        />
      </motion.svg>

      {/* Headline */}
      <motion.div style={{ y: titleY }} className="relative z-10 mx-auto px-4 text-center">
        <h1 className="font-display text-[clamp(3.6rem,12.6vw,12.5rem)] uppercase leading-[0.84] text-tangerine">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: ready ? "0%" : "105%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.06 * i }}
              >
                {line}
              </motion.span>
              {i < LINES.length - 1 && " "}
            </span>
          ))}
        </h1>

        <span className="absolute left-[22%] top-[19%]">
          <PopPill play={ready} rotate={-5} delay={0.3}>Independent studio</PopPill>
        </span>
        <span className="absolute left-[4%] top-[47%] sm:left-[8%]">
          <PopPill play={ready} rotate={-7} delay={0.38}>Websites &amp; web apps</PopPill>
        </span>
        <span className="absolute -bottom-[6%] right-[6%] sm:right-[10%]">
          <PopPill play={ready} rotate={-3} delay={0.46}>No templates, no fluff</PopPill>
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="font-body relative z-10 mx-auto mt-12 max-w-md px-6 text-center text-[0.98rem] leading-relaxed text-char/75 sm:mt-14 sm:text-lg"
      >
        Modern Digital Labs designs and builds websites and web apps for businesses in Harare and across Zimbabwe,
        with hosting and domains sorted too.
      </motion.p>

      {/* The parade: our 3D service icons hopping along the bottom */}
      <motion.div
        style={{ x: paradeX }}
        className="relative z-10 mt-6 flex items-end justify-center gap-[4vw] px-4 pb-10 pt-10 sm:mt-auto sm:gap-[6vw] sm:pb-10"
        aria-hidden="true"
      >
        {SERVICE_CARDS.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ y: 120, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.4 + i * 0.06 }}
          >
            <div className="hop" style={{ animationDelay: `${i * 0.22}s` }}>
              <Image
                src={s.src}
                alt=""
                width={240}
                height={240}
                priority={i < 3}
                className="h-auto w-[17vw] max-w-[9.5rem] mix-blend-multiply"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
