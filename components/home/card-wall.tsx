"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import ShowCard from "@/components/home/show-card";
import WordReveal from "@/components/home/word-reveal";
import Bracket from "@/components/home/bracket";
import { ALL_CARDS } from "@/lib/showcase";

const COLS = 7;
const ROWS = 4;

/**
 * A tilted wall of cards that slides past as you scroll, fading out into the heading below it.
 * Alternate columns travel in opposite directions.
 */
export default function CardWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["10%", "-18%"]);
  const down = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-14%", "8%"]);
  const tilt = useTransform(scrollYProgress, [0, 0.6], reduce ? [40, 40] : [52, 34]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-canvas pb-24 text-ink md:pb-36">
      <div className="relative h-[70svh] overflow-hidden md:h-[85svh]" style={{ perspective: 1200 }} aria-hidden="true">
        <motion.div
          className="absolute left-1/2 top-[45%] grid w-[150vw] -translate-x-1/2 -translate-y-1/2 gap-[1.6vw] md:w-[118vw]"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, rotateX: tilt, rotateZ: -14, transformStyle: "preserve-3d" }}
        >
          {Array.from({ length: COLS }, (_, col) => (
            <motion.div key={col} className="flex flex-col gap-[1.6vw]" style={{ y: col % 2 ? down : up }}>
              {Array.from({ length: ROWS }, (_, row) => {
                const item = ALL_CARDS[(col * 3 + row * 5) % ALL_CARDS.length];
                return <ShowCard key={row} item={item} sizes="18vw" showLabel={false} />;
              })}
            </motion.div>
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent via-canvas/80 to-canvas" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-t from-transparent to-canvas" />
      </div>

      <div className="relative mx-auto -mt-[4svh] max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <WordReveal
          text="Start with what your business"
          className="max-w-[14ch] text-[clamp(2.8rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.05em]"
          accent={<Bracket>needs</Bracket>}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <p className="text-[1.1rem] font-medium leading-snug md:col-span-5">
            Five services, one team. Pick the one you need, or let us handle all of it from domain to launch.
          </p>
          <p className="text-[0.95rem] leading-relaxed text-ink/60 md:col-span-4 md:col-start-7">
            Skip the back and forth between a designer, a developer and a hosting company. We plan, build and look after it in one place.
          </p>
        </div>
      </div>
    </section>
  );
}
