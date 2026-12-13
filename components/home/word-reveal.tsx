"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const blur = useTransform(progress, range, ["blur(6px)", "blur(0px)"]);
  const y = useTransform(progress, range, ["0.12em", "0em"]);
  return (
    <motion.span style={{ opacity, filter: blur, y }} className="inline-block">
      {children}
    </motion.span>
  );
}

/**
 * Text that comes into focus word by word as it scrolls through the viewport.
 * The words stay in the DOM as plain text, so the heading reads normally without motion.
 */
export default function WordReveal({
  text,
  as: Tag = "h2",
  className,
  accent,
}: {
  text: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  /** Rendered after the scrolled words, e.g. a <Bracket>. */
  accent?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  const MTag = motion[Tag];

  return (
    <MTag ref={ref as never} className={cn("display", className)}>
      {words.map((w, i) => (
        <span key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>{" "}
        </span>
      ))}
      {accent}
    </MTag>
  );
}
