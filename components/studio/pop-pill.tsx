"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  rotate?: number;
  delay?: number;
  /** Pops when true; if left undefined, pops when scrolled into view. */
  play?: boolean;
  tone?: "dark" | "orange" | "outline";
  className?: string;
};

const TONES = {
  dark: "bg-char text-white",
  orange: "bg-tangerine text-white",
  outline: "border-2 border-tangerine bg-cream text-tangerine",
};

/** The tilted rounded tag that springs out of nothing. */
export default function PopPill({ children, rotate = -4, delay = 0, play, tone = "dark", className = "" }: Props) {
  const shown = { scale: 1, rotate, opacity: 1 };
  const hidden = { scale: 0, rotate: rotate - 14, opacity: 0 };
  const transition = { type: "spring" as const, stiffness: 420, damping: 15, delay };
  return (
    <motion.span
      initial={hidden}
      {...(play === undefined
        ? { whileInView: shown, viewport: { once: true, margin: "-10% 0px" } }
        : { animate: play ? shown : hidden })}
      transition={transition}
      className={`font-body inline-block whitespace-nowrap rounded-full px-4 py-2 text-[0.8rem] font-medium leading-none sm:px-5 sm:py-2.5 sm:text-base ${TONES[tone]} ${className}`}
    >
      {children}
    </motion.span>
  );
}
