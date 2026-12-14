"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import PopPill from "./pop-pill";

type Pill = { text: string; at: number; className: string; rotate: number; tone?: "dark" | "orange" };

type Props = {
  label: string;
  text: string;
  pills?: Pill[];
  className?: string;
};

const PEACH = "#F7B79A";
const ORANGE = "#FF5400";
const INK = "#141414";

function Word({ word, progress, start, end }: { word: string; progress: MotionValue<number>; start: number; end: number }) {
  const mid = start + (end - start) * 0.5;
  const color = useTransform(progress, [start, mid, end], [PEACH, ORANGE, INK]);
  return (
    <motion.span style={{ color }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/**
 * Big statement whose words fill from peach to tangerine to ink as it scrolls past,
 * with tags popping out at set points.
 */
export default function FillText({ label, text, pills = [], className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached((r) => Math.max(r, v)));

  const words = text.split(" ");
  const span = 1 / words.length;

  return (
    <section className={`bg-cream px-5 py-28 sm:py-40 ${className}`}>
      <p className="font-body mb-10 text-center text-xs font-semibold uppercase tracking-[0.08em] text-char sm:mb-14 sm:text-sm">
        {label}
      </p>
      <div ref={ref} className="relative mx-auto max-w-[62rem]">
        <p className="font-display text-center text-[clamp(2.1rem,5.4vw,4.9rem)] leading-[1.02]" style={{ fontVariationSettings: '"wdth" 85, "opsz" 96', fontWeight: 700 }}>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} start={i * span * 0.9} end={i * span * 0.9 + span * 2.2} />
            ))}
          </span>
        </p>
        {pills.map((p) => (
          <span key={p.text} className={`absolute ${p.className}`}>
            <PopPill play={reached >= p.at} rotate={p.rotate} tone={p.tone ?? "orange"}>
              {p.text}
            </PopPill>
          </span>
        ))}
      </div>
    </section>
  );
}
