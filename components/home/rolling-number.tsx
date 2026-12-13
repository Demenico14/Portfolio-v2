"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

/**
 * A number whose digits roll into place like a counter when it scrolls into view.
 * Non-digit characters are shown as they are. Screen readers get the plain value.
 */
export default function RollingNumber({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-none">
        {value.split("").map((ch, i) => {
          const d = Number(ch);
          if (Number.isNaN(d) || ch === " ") return <span key={i}>{ch === " " ? " " : ch}</span>;
          return (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden">
              <motion.span
                className="flex flex-col"
                initial={{ y: "0em" }}
                animate={{ y: inView ? `-${d + 10}em` : "0em" }}
                transition={{ duration: 1.4 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                {Array.from({ length: 20 }, (_, n) => (
                  <span key={n} className="block h-[1em] leading-none">
                    {n % 10}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
