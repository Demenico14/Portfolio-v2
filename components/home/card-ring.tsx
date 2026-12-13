"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import ShowCard from "@/components/home/show-card";
import { ALL_CARDS, type ShowItem } from "@/lib/showcase";

const N = ALL_CARDS.length;
const STEP = 360 / N;

function RingCard({ item, i, width, radius }: { item: ShowItem; i: number; width: number; radius: number }) {
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width,
        marginLeft: -width / 2,
        marginTop: -(width * 4) / 3 / 2,
        transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div style={{ backfaceVisibility: "hidden" }}>
        <ShowCard item={item} sizes={`${Math.round(width)}px`} showLabel={false} />
      </div>
      {/* Back face, seen through the far side of the ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[14px] bg-[linear-gradient(160deg,#dfe7f7,#c9d6ef)]"
        style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
      />
    </div>
  );
}

function Ring({
  items,
  width,
  radius,
  rotateY,
  rotateX,
  y,
  scale,
  opacity,
}: {
  items: ShowItem[];
  width: number;
  radius: number;
  rotateY: MotionValue<number>;
  rotateX: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  opacity?: MotionValue<number>;
}) {
  return (
    <motion.div className="absolute left-1/2 top-1/2 size-0" style={{ y, scale, opacity, rotateX, transformStyle: "preserve-3d" }}>
      <motion.div className="absolute size-0" style={{ rotateY, transformStyle: "preserve-3d" }}>
        {items.map((item, i) => (
          <RingCard key={item.id} item={item} i={i} width={width} radius={radius} />
        ))}
      </motion.div>
    </motion.div>
  );
}

/**
 * Our work and services as a ring of cards that spins as the page scrolls.
 * Halfway through, a second ring lifts off above it and turns the other way.
 */
export default function CardRing() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const [size, setSize] = useState({ w: 150, r: 360 });
  const [front, setFront] = useState(0);

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const w = Math.max(92, Math.min(190, vw * 0.115));
      setSize({ w, r: (w * N) / (2 * Math.PI) * 1.18 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });

  const spin = useTransform(p, [0, 1], reduce ? [-8, -8] : [10, -430]);
  const spinBack = useTransform(p, [0, 1], reduce ? [20, 20] : [60, 300]);
  const tilt = useTransform(p, [0, 0.25, 0.55, 1], reduce ? [-6, -6, -6, -6] : [-2, -7, -14, -20]);
  const mainY = useTransform(p, [0.35, 0.7], [0, size.r * 0.2]);
  const mainScale = useTransform(p, [0, 0.18, 0.9, 1], [0.72, 1, 1.04, 1.2]);
  const topTilt = useTransform(p, [0.35, 0.75], [-6, -58]);
  const topY = useTransform(p, [0.35, 0.75], [0, -size.r * 0.5]);
  const topScale = useTransform(p, [0.35, 0.75], [0.6, 0.86]);
  const topOpacity = useTransform(p, [0.33, 0.45], [0, 1]);
  const captionOpacity = useTransform(p, [0.04, 0.14, 0.88, 0.98], [0, 1, 1, 0]);

  useMotionValueEvent(spin, "change", (v) => {
    const idx = ((Math.round(-v / STEP) % N) + N) % N;
    setFront(idx);
  });

  const top = [...ALL_CARDS].reverse();

  return (
    <section ref={ref} aria-label="Our services and work" className="relative h-[340vh] bg-canvas">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: 1500, perspectiveOrigin: "50% 42%" }}>
        <div aria-hidden="true" className="ring-floor pointer-events-none absolute inset-x-0 bottom-0 h-1/2" />
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          <Ring items={top} width={size.w * 0.78} radius={size.r * 0.78} rotateY={spinBack} rotateX={topTilt} y={topY} scale={topScale} opacity={topOpacity} />
          <Ring items={ALL_CARDS} width={size.w} radius={size.r} rotateY={spin} rotateX={tilt} y={mainY} scale={mainScale} />
        </div>

        <motion.div
          style={{ opacity: captionOpacity }}
          className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[90rem] items-end justify-between gap-6 px-5 pb-8 sm:px-8 lg:px-12"
        >
          <p className="mono-label text-[11px] text-ink/50">What we make</p>
          <p aria-hidden="true" className="display text-right text-2xl tracking-[-0.03em] md:text-4xl">
            {ALL_CARDS[front].kind === "service" ? ALL_CARDS[front].label : "Our work: Rattle Road"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
