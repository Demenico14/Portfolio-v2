"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import ShowCard from "@/components/home/show-card";
import Bracket from "@/components/home/bracket";
import { ALL_CARDS, type ShowItem } from "@/lib/showcase";
import { whatsappLink } from "@/lib/whatsapp";
import { useIntroDone } from "@/lib/intro";

const ease = [0.22, 1, 0.36, 1] as const;

type Float = {
  item: ShowItem;
  x: string; // left, % of the hero
  y: string; // top, % of the hero
  w: string; // card width
  rot: number;
  depth: number; // 0.2 (far) to 1.4 (near): drives parallax, drift and blur
  front?: boolean; // sits over the headline
  mobile?: boolean; // also shown on phones
};

const c = (id: string) => ALL_CARDS.find((x) => x.id === id)!;

const FLOATS: Float[] = [
  { item: c("website"), x: "17%", y: "13%", w: "clamp(84px,9vw,150px)", rot: -14, depth: 0.7, mobile: true },
  { item: c("falls"), x: "56%", y: "8%", w: "clamp(70px,7vw,118px)", rot: 9, depth: 0.35 },
  { item: c("web-app"), x: "74%", y: "44%", w: "clamp(110px,12vw,200px)", rot: 12, depth: 1.2, front: true, mobile: true },
  { item: c("hwange"), x: "88%", y: "10%", w: "clamp(60px,6vw,104px)", rot: -18, depth: 0.25 },
  { item: c("hosting"), x: "3%", y: "52%", w: "clamp(90px,9.5vw,160px)", rot: -8, depth: 0.9, mobile: true },
  { item: c("kariba"), x: "24%", y: "62%", w: "clamp(64px,6vw,100px)", rot: 16, depth: 0.3 },
  { item: c("domains"), x: "47%", y: "44%", w: "clamp(80px,8vw,132px)", rot: -6, depth: 0.55 },
  { item: c("harare"), x: "88%", y: "70%", w: "clamp(90px,10vw,170px)", rot: 14, depth: 1.4, front: true },
  { item: c("maintenance"), x: "62%", y: "70%", w: "clamp(84px,8.5vw,146px)", rot: -12, depth: 0.8, mobile: true },
  { item: c("garage"), x: "38%", y: "80%", w: "clamp(56px,5vw,88px)", rot: 22, depth: 0.2 },
];

function FloatCard({
  f,
  i,
  progress,
  px,
  py,
  reduce,
  ready,
}: {
  ready: boolean;
  f: Float;
  i: number;
  progress: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduce: boolean;
}) {
  const k = reduce ? 0 : 1;
  const y = useTransform(progress, [0, 1], [0, -f.depth * 520 * k]);
  const rotate = useTransform(progress, [0, 1], [f.rot, f.rot + f.depth * 28 * k * (i % 2 ? 1 : -1)]);
  const x = useTransform(px, (v) => v * f.depth * 26 * k);
  const yp = useTransform(py, (v) => v * f.depth * 18 * k);
  const blur = f.depth < 0.4 ? `blur(${(0.4 - f.depth) * 10}px)` : f.depth > 1.1 ? `blur(${(f.depth - 1.1) * 5}px)` : undefined;

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${f.front ? "z-20" : "z-0"} ${f.mobile ? "" : "hidden md:block"}`}
      style={{ left: f.x, top: f.y, width: f.w, y, x, rotate, filter: blur }}
    >
      <motion.div style={{ y: yp }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.55, rotate: f.rot * 2, y: 60 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0, y: 0 } : undefined}
          transition={{ duration: 1.3, ease, delay: 0.1 + i * 0.06 }}
        >
          <div className="float-idle" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${7 + (i % 4) * 1.5}s` }}>
            <ShowCard item={f.item} sizes="200px" priority={i < 4} showLabel={false} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Line({ children, delay, className, ready }: { children: React.ReactNode; delay: number; className?: string; ready: boolean }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={ready ? { y: 0 } : undefined}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const QUOTE_URL = whatsappLink("Hi MDL, I'd like a quote for a project. What I need:", "home-hero");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 50, damping: 18 });
  const py = useSpring(my, { stiffness: 50, damping: 18 });
  const textY = useTransform(progress, [0, 1], [0, reduce ? 0 : 160]);
  const textOpacity = useTransform(progress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-canvas text-ink">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />

      {FLOATS.map((f, i) => (
        <FloatCard key={f.item.id} f={f} i={i} progress={progress} px={px} py={py} reduce={reduce} ready={ready} />
      ))}

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[90rem] flex-col px-5 pb-10 pt-32 sm:px-8 md:pt-36 lg:px-12"
      >
        <h1 className="display text-[clamp(2.9rem,10.2vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">
          <Line delay={0.05} ready={ready}>Websites &amp; apps</Line>
          <Line delay={0.18} ready={ready} className="text-right">
            built to <Bracket delay={0.9} play={ready}>grow</Bracket>
          </Line>
        </h1>

        <div className="mt-auto grid gap-8 pt-16 md:grid-cols-12 md:items-end">
          <motion.div
            className="md:col-span-5 lg:col-span-4"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
          >
            <p className="text-[1.05rem] font-medium leading-snug md:text-[1.15rem]">
              Modern Digital Labs builds fast, modern websites and web apps for businesses in Harare and across Zimbabwe.
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/60">
              Tell us what you need. We design it, build it, host it and keep it running.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn bg-ink text-white hover:bg-signal-deep"
              >
                Get a free quote
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link href="/services" className="pill-btn border border-ink/15 bg-white/70 backdrop-blur hover:bg-white">
                Our services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
          <motion.p
            className="mono-label text-[11px] text-ink/50 md:col-span-3 md:col-start-10 md:text-right"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Harare, Zimbabwe · Available for new projects
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
