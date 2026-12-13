"use client";

import { motion } from "motion/react";

/**
 * A word set in brackets, the page's signature accent: the brackets close in on the word
 * as it arrives, and the word carries a slow blue shimmer.
 */
export default function Bracket({ children, delay = 0.35 }: { children: string; delay?: number }) {
  return (
    <span className="relative inline-flex items-baseline whitespace-nowrap">
      <motion.span
        aria-hidden="true"
        className="font-light text-ink/35"
        initial={{ x: "-0.35em", opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        (
      </motion.span>
      <span className="bracket-shimmer px-[0.04em]">{children}</span>
      <motion.span
        aria-hidden="true"
        className="font-light text-ink/35"
        initial={{ x: "0.35em", opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        )
      </motion.span>
    </span>
  );
}
