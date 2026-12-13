"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import WordReveal from "@/components/home/word-reveal";
import Bracket from "@/components/home/bracket";
import RollingNumber from "@/components/home/rolling-number";

const stats = [
  { value: "8", label: "Stages across Zimbabwe" },
  { value: "6", label: "Vehicles to unlock" },
  { value: "8", label: "Hidden soapstone birds" },
];

const strip = ["03_great_zimbabwe", "04_hwange_elephants", "05_kariba", "06_harare_at_night"];

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });
  const rotateY = useTransform(smooth, [0, 0.5, 1], reduce ? [0, 0, 0] : [-26, -6, 16]);
  const rotateX = useTransform(smooth, [0, 0.5, 1], reduce ? [0, 0, 0] : [16, 6, -6]);
  const scale = useTransform(smooth, [0, 0.45], reduce ? [1, 1] : [0.82, 1]);
  const stripX = useTransform(smooth, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-14%"]);

  return (
    <section id="projects" className="overflow-hidden bg-canvas py-24 text-ink md:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <WordReveal
            text="Real products, shipped by"
            className="text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.05em] md:col-span-8"
            accent={<Bracket>us</Bracket>}
          />
          <p className="max-w-sm leading-relaxed text-ink/60 md:col-span-4">
            Rattle Road is our first mobile game, with more launches coming soon.
          </p>
        </div>
      </div>

      <div ref={ref} className="relative mx-auto mt-16 max-w-[90rem] px-5 sm:px-8 lg:px-12" style={{ perspective: 1600 }}>
        <motion.div
          style={{ rotateY, rotateX, scale, transformStyle: "preserve-3d" }}
          className="relative mx-auto w-full max-w-[60rem] rounded-[2.6rem] p-[10px] pl-[14px] md:p-[14px] md:pl-[20px]"
        >
          <div
            className="absolute inset-0 rounded-[2.6rem]"
            style={{
              background: "linear-gradient(160deg, #2a3550, #10172a 55%)",
              boxShadow: "0 0 0 1px rgb(191 219 254 / 0.25), 0 60px 100px -40px rgb(11 17 32 / 0.55), 0 20px 40px -20px rgb(30 64 175 / 0.35)",
            }}
          />
          <div className="relative overflow-hidden rounded-[2rem]" style={{ aspectRatio: "16/9" }}>
            <Image
              src="/rattleroad/02_victoria_falls.jpg"
              alt="Rattle Road gameplay: a pickup driving past Victoria Falls under a rainbow"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 92vw, 60rem"
            />
          </div>
        </motion.div>
      </div>

      {/* Drifting strip of more screens */}
      <motion.div style={{ x: stripX }} className="mt-10 flex gap-4 pl-[6vw]" aria-hidden="true">
        {strip.map((s) => (
          <div key={s} className="relative aspect-video w-[44vw] shrink-0 overflow-hidden rounded-[20px] md:w-[24vw]">
            <Image src={`/rattleroad/${s}.jpg`} alt="" fill sizes="(max-width: 768px) 44vw, 24vw" className="object-cover" />
          </div>
        ))}
      </motion.div>

      <div className="mx-auto mt-16 grid max-w-[90rem] gap-10 px-5 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <h3 className="display text-3xl tracking-[-0.035em] md:text-4xl">Rattle Road: Hill Racing</h3>
          <p className="mt-4 max-w-md leading-relaxed text-ink/60">
            Now in early access on Google Play. A cartoon physics hill-driving game across Zimbabwe, from Rural Roads to Victoria Falls, with six vehicles to upgrade and style.
          </p>
          <Link href="/rattleroad" className="pill-btn mt-7 bg-ink text-white hover:bg-signal-deep">
            View Rattle Road
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <dl className="grid grid-cols-3 gap-3 md:col-span-6 md:col-start-7">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end rounded-[24px] bg-white p-5 md:p-6">
              <dt className="mt-3 text-[0.85rem] leading-snug text-ink/60">{s.label}</dt>
              <dd className="display text-[clamp(2.6rem,5vw,4.4rem)] font-medium tracking-[-0.06em]">
                <RollingNumber value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
