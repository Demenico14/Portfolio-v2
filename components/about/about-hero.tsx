"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useIntroDone } from "@/lib/intro";
import { PERSON } from "@/lib/cv";
import PopPill from "@/components/studio/pop-pill";

const SWIRL = "M40 40C300 -20 520 120 420 300C330 460 80 420 120 600C160 780 520 700 640 860C760 1020 540 1180 300 1120";

/** Name in giant tangerine type, tags popping off it, and a loop drawing itself down the side. */
export default function AboutHero() {
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Draws a third of the way in on arrival, then the rest as you scroll.
  const intro = useSpring(0, { stiffness: 70, damping: 20 });
  useEffect(() => {
    if (ready) intro.set(1);
  }, [ready, intro]);
  const swirlDraw = useTransform([intro, scrollYProgress], ([a, b]: number[]) => a * (0.35 + 0.65 * Math.min(1, b / 0.8)));
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream px-4 pb-16 pt-28 sm:min-h-[100svh] sm:px-6 sm:pb-20 sm:pt-32">
      <svg
        className="pointer-events-none absolute -right-24 top-10 hidden h-[115%] w-auto sm:-right-10 sm:block"
        viewBox="0 0 700 1160"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d={SWIRL}
          stroke="var(--tangerine)"
          strokeWidth={34}
          strokeLinecap="round"
          style={{ pathLength: swirlDraw }}
        />
      </svg>

      <motion.div style={{ y: nameY }} className="relative z-10">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:text-sm">About me</p>
        <h1 className="font-display mt-6 text-[clamp(4.2rem,17vw,15rem)] uppercase leading-[0.82] text-tangerine">
          {["Dominic", "Mushayi"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.03em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: ready ? "0%" : "105%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.07 * i }}
              >
                {line}
              </motion.span>
              {i === 0 && " "}
            </span>
          ))}
        </h1>

        <span className="absolute left-[40%] top-[22%] sm:left-[52%]">
          <PopPill play={ready} rotate={-5} delay={0.28}>AI &amp; ML graduate</PopPill>
        </span>
        <span className="absolute left-[2%] top-[56%] sm:left-[18%]">
          <PopPill play={ready} rotate={6} delay={0.36} tone="orange">First Class Honours</PopPill>
        </span>
        <span className="absolute -bottom-6 right-[4%] sm:right-[30%]">
          <PopPill play={ready} rotate={-3} delay={0.44}>{PERSON.role}</PopPill>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="relative z-10 mt-20 grid gap-8 sm:mt-24 md:grid-cols-12"
      >
        <p className="font-body text-lg leading-relaxed text-tangerine md:col-span-5 md:col-start-7 md:text-xl">
          I&apos;m the developer behind Modern Digital Labs: an AI and machine learning graduate from the University of
          Zimbabwe who builds web apps, fintech systems and AI tools, here in Harare. Right now I&apos;m also a Research
          &amp; Innovation Graduate Trainee at Rainbow Towers Hotel.
        </p>
        <div className="font-body flex flex-wrap gap-2 md:col-span-5 md:col-start-7">
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full bg-char px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-tangerine">
            LinkedIn
          </a>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="rounded-full bg-char px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-tangerine">
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
