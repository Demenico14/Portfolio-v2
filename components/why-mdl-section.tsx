"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Gauge, MonitorSmartphone, LifeBuoy, TrendingUp } from "lucide-react";
import WordReveal from "@/components/home/word-reveal";
import Bracket from "@/components/home/bracket";

const reasons = [
  { title: "Modern development", description: "Built using current technologies and development practices.", Icon: Gauge },
  { title: "Responsive design", description: "Optimized for desktop, tablet, and mobile devices.", Icon: MonitorSmartphone },
  { title: "Reliable support", description: "Clear communication and ongoing technical assistance.", Icon: LifeBuoy },
  { title: "Scalable solutions", description: "Systems designed to support future growth.", Icon: TrendingUp },
];

/** A card that leans toward the pointer, with a soft highlight following it. */
function TiltCard({ children, i }: { children: React.ReactNode; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 160, damping: 18 });
  const glow = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(320px circle at ${x * 100}% ${y * 100}%, rgb(59 130 246 / 0.14), transparent 60%)`);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="relative h-full overflow-hidden rounded-[28px] border border-white bg-white/80 p-7 shadow-[0_24px_50px_-30px_rgb(11_17_32/0.35)] md:p-8"
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
        <div className="relative">{children}</div>
      </motion.div>
    </motion.div>
  );
}

export default function WhyMdlSection() {
  return (
    <section id="why-mdl" className="bg-canvas py-24 text-ink md:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <WordReveal
            text="Why businesses work with"
            className="text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.05em] md:col-span-8"
            accent={<Bracket>MDL</Bracket>}
          />
          <p className="max-w-sm leading-relaxed text-ink/60 md:col-span-4">
            Our approach is simple: build products that are functional, modern, and easy to use.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {reasons.map(({ title, description, Icon }, i) => (
            <TiltCard key={title} i={i}>
              <span className="grid size-12 place-items-center rounded-2xl bg-paper text-signal-deep">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="display mt-16 text-2xl tracking-[-0.03em] md:mt-24">{title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/60">{description}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
