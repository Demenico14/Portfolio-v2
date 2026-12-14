"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SERVICE_CARDS } from "@/lib/showcase";

const STEPS = [
  {
    title: "We get what you actually need",
    tag: "Planning",
    body: "Understanding your goals and project requirements before anything gets designed, so the site does a job, not just looks nice.",
    img: SERVICE_CARDS[3],
  },
  {
    title: "Clean layouts people get instantly",
    tag: "Design",
    body: "Creating clean and user-friendly layouts, planned for phones first, then tablet and desktop.",
    img: SERVICE_CARDS[0],
  },
  {
    title: "Built properly, tested properly",
    tag: "Development",
    body: "Building and testing the final product with modern tools, fast page loads and clean, maintainable code.",
    img: SERVICE_CARDS[1],
  },
  {
    title: "Live, hosted and looked after",
    tag: "Launch",
    body: "Deployment, hosting setup and domain configuration, then support after launch day.",
    img: SERVICE_CARDS[2],
  },
];

const TILTS = [-2.5, 2, -1.5, 1.2];

function Card({ i, n, progress }: { i: number; n: number; progress: MotionValue<number> }) {
  const step = STEPS[i];
  const start = i / n;
  const end = (i + 1) / n;
  const last = i === n - 1;
  // Each card (but the last) flies up and away during its slice of the scroll.
  const y = useTransform(progress, [start, end], ["0%", last ? "0%" : "-130%"]);
  const rotate = useTransform(progress, [start, end], [TILTS[i], last ? TILTS[i] : TILTS[i] - 10]);
  return (
    <motion.article
      style={{ y, rotate, zIndex: n - i }}
      className="absolute inset-x-0 mx-auto flex h-full w-full max-w-3xl flex-col rounded-3xl bg-cream p-6 shadow-[0_2px_0_rgba(0,0,0,0.06)] sm:p-10"
    >
      <div className="flex items-start justify-between gap-6">
        <h3 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[0.95] text-tangerine" style={{ fontVariationSettings: '"wdth" 85, "opsz" 96', fontWeight: 700 }}>
          {step.title}
        </h3>
        <span className="font-display grid h-14 w-14 shrink-0 place-items-center rounded-full bg-tangerine text-2xl text-cream sm:h-16 sm:w-16 sm:text-3xl">
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-auto flex items-end gap-5 pt-6 sm:gap-8">
        <div className="relative h-24 w-24 shrink-0 rounded-full bg-blush sm:h-32 sm:w-32">
          <Image src={step.img.src} alt="" fill sizes="128px" className="object-contain p-2 mix-blend-multiply" />
        </div>
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char">{step.tag}</p>
          <p className="font-body mt-2 max-w-md text-[0.98rem] leading-relaxed text-tangerine sm:text-lg">{step.body}</p>
        </div>
      </div>
    </motion.article>
  );
}

/** The four steps as a stack of cards on a tangerine slab; scrolling flicks each one away. */
export default function ProcessStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="process" className="scroll-mt-20 bg-cream">
      <div className="relative px-4 pb-10 sm:px-6">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:absolute sm:left-6 sm:top-2 sm:text-sm">
          How it works
        </p>
        <h2 className="font-display mt-4 text-[clamp(3.2rem,9vw,7.5rem)] uppercase leading-[0.86] text-char sm:mt-0 sm:pl-[22%]">
          Four steps,
          <br />
          no surprises
        </h2>
      </div>

      <div ref={ref} className="relative h-[320vh]">
        <div className="sticky top-0 flex h-[100svh] items-center px-3 py-20">
          <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-tangerine px-4 py-10 sm:px-10 sm:py-14">
            <div className="relative mx-auto h-full max-w-3xl">
              {STEPS.map((_, i) => (
                <Card key={i} i={i} n={STEPS.length} progress={scrollYProgress} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
