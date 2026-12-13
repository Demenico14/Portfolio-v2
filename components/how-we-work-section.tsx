"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import WordReveal from "@/components/home/word-reveal";
import RollingNumber from "@/components/home/rolling-number";
import { SERVICE_CARDS } from "@/lib/showcase";
import Image from "next/image";

const steps = [
  { title: "Planning", description: "Understanding your goals and project requirements.", img: SERVICE_CARDS[3] },
  { title: "Design", description: "Creating clean and user-friendly layouts.", img: SERVICE_CARDS[0] },
  { title: "Development", description: "Building and testing the final product.", img: SERVICE_CARDS[1] },
  { title: "Launch", description: "Deployment, hosting setup, and support.", img: SERVICE_CARDS[2] },
];

function StepCard({ step, i }: { step: (typeof steps)[number]; i: number }) {
  return (
    <article className="relative flex h-full min-h-0 w-[min(82vw,30rem)] shrink-0 flex-col overflow-hidden rounded-[32px] bg-white p-7 shadow-[0_30px_60px_-34px_rgb(11_17_32/0.4)] md:p-9 lg:w-[34rem]">
      <div className="flex items-start justify-between">
        <RollingNumber value={String(i + 1).padStart(2, "0")} className="display text-[clamp(4rem,8vw,7rem)] font-medium tracking-[-0.06em] text-ink" />
        <span className="mono-label mt-3 text-[11px] text-ink/45">Step {i + 1} of 4</span>
      </div>
      <div className="relative my-4 min-h-0 w-full flex-1">
        <Image src={step.img.src} alt="" fill sizes="300px" className="float-idle object-contain" style={{ animationDelay: `${-i * 1.7}s` }} />
      </div>
      <h3 className="display text-3xl tracking-[-0.035em] md:text-4xl">{step.title}</h3>
      <p className="mt-3 max-w-xs leading-relaxed text-ink/60">{step.description}</p>
    </article>
  );
}

/**
 * The process as a row of large cards. On wide screens the section pins and the row
 * slides sideways as you scroll; on phones the cards simply stack.
 */
export default function HowWeWorkSection() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const x = useTransform(p, [0.05, 0.95], [0, -distance]);
  const bar = useTransform(p, [0.05, 0.95], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      setDistance(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div id="process">
      {/* Wide screens: pinned sideways track */}
      <section ref={ref} className="relative hidden bg-canvas text-ink lg:block" style={{ height: reduce ? "auto" : `calc(100svh + ${distance}px)` }}>
        <div className={reduce ? "py-24" : "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden"}>
          <div className="mx-auto mb-8 mt-16 flex w-full max-w-[90rem] items-end justify-between gap-8 px-12">
            <WordReveal text="How we work" className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.045em]" />
            <p className="max-w-sm pb-2 text-right leading-relaxed text-ink/60">
              A transparent, collaborative process designed to deliver results from day one.
            </p>
          </div>
          <motion.div ref={track} style={{ x: reduce ? 0 : x }} className={`flex h-[min(66svh,44rem)] gap-5 pl-12 pr-12 ${reduce ? "overflow-x-auto" : ""}`}>
            {steps.map((s, i) => (
              <StepCard key={s.title} step={s} i={i} />
            ))}
          </motion.div>
          <div className="mx-auto mt-10 w-full max-w-[90rem] px-12">
            <div className="h-[2px] overflow-hidden rounded-full bg-ink/10">
              <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-ink" />
            </div>
          </div>
        </div>
      </section>

      {/* Phones and tablets: stacked */}
      <section className="bg-canvas py-24 text-ink lg:hidden">
        <div className="px-5 sm:px-8">
          <WordReveal text="How we work" className="text-[clamp(2.4rem,9vw,4rem)] font-medium leading-[0.95] tracking-[-0.045em]" />
          <p className="mt-5 max-w-sm leading-relaxed text-ink/60">
            A transparent, collaborative process designed to deliver results from day one.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                className="h-[30rem] w-full max-w-[30rem] [&>article]:w-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <StepCard step={s} i={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
