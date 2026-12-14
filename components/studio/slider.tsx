"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ALL_CARDS } from "@/lib/showcase";

const PANELS = ["bg-tangerine", "bg-char", "bg-blush", "bg-[#FFD9C2]", "bg-[#2B2B2B]"];

/** A strip of rounded cards that slides sideways as you scroll down. */
export default function Slider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-38%"]);

  return (
    <div ref={ref} className="overflow-hidden bg-cream py-4" aria-label="A look at our work" role="region">
      <motion.ul style={{ x }} className="flex w-max gap-3 px-3">
        {ALL_CARDS.map((c, i) => (
          <li
            key={c.id}
            className={`relative h-[clamp(14rem,34vw,27rem)] w-[clamp(11rem,27vw,21rem)] shrink-0 overflow-hidden rounded-2xl ${
              c.kind === "service" ? PANELS[i % PANELS.length] : "bg-char"
            }`}
          >
            <Image
              src={c.src}
              alt={c.alt}
              fill
              sizes="(min-width: 768px) 27vw, 50vw"
              className={c.kind === "service" ? "object-contain p-8" : "object-cover"}
            />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
