"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import ShowCard from "@/components/home/show-card";
import Bracket from "@/components/home/bracket";
import { ALL_CARDS } from "@/lib/showcase";

const WHATSAPP_URL = whatsappLink("Hi MDL, I'd like to discuss a project. What I need:", "home-contact");

/** Cards spaced around an ellipse, each keeping its place as the whole orbit turns with scroll. */
const ORBIT = ALL_CARDS.slice(0, 10);

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const turn = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-0.6, 0.6]);

  return (
    <section id="contact" ref={ref} className="relative isolate overflow-hidden bg-canvas pb-28 pt-28 text-ink md:pb-56 md:pt-48">
      {/* Orbiting cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {ORBIT.map((item, i) => (
          <OrbitCard key={item.id} i={i} total={ORBIT.length} turn={turn} item={item} />
        ))}
      </div>

      <div className="relative mx-auto max-w-[90rem] px-5 text-center sm:px-8 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="display mx-auto max-w-[13ch] text-[clamp(2.8rem,8.5vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em]"
        >
          Tell us the idea. See where it <Bracket>goes</Bracket>
        </motion.h2>
        <p className="mx-auto mt-8 max-w-md leading-relaxed text-ink/65">
          Need a website, application, or hosting solution? Reach out to Modern Digital Labs on WhatsApp. We respond promptly to every enquiry.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill-btn bg-ink text-white hover:bg-signal-deep">
            Chat on WhatsApp
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <Link href="/services" className="pill-btn border border-ink/15 bg-white/70 backdrop-blur hover:bg-white">
            Explore services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <dl className="mono-label mx-auto mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[11px] text-ink/55">
          <div className="flex gap-2">
            <dt>WhatsApp</dt>
            <dd className="select-all text-ink">{WHATSAPP_DISPLAY}</dd>
          </div>
          <div className="flex gap-2">
            <dt>Based in</dt>
            <dd className="text-ink">Harare, Zimbabwe</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>Status</dt>
            <dd className="flex items-center gap-1.5 text-ink">
              <span className="size-1.5 rounded-full bg-[#1FA855]" aria-hidden="true" />
              Available
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function OrbitCard({
  i,
  total,
  turn,
  item,
}: {
  i: number;
  total: number;
  turn: MotionValue<number>;
  item: (typeof ALL_CARDS)[number];
}) {
  const base = (i / total) * Math.PI * 2;
  const left = useTransform(turn, (t) => `${(50 + Math.cos(base + t) * 46).toFixed(2)}%`);
  const top = useTransform(turn, (t) => `${(50 + Math.sin(base + t) * 45).toFixed(2)}%`);
  const depth = useTransform(turn, (t) => Math.round(((Math.sin(base + t) + 1) / 2) * 1000) / 1000); // 0 = far (top), 1 = near (bottom)
  const scale = useTransform(depth, (d) => Math.round((0.7 + d * 0.4) * 1000) / 1000);
  const opacity = useTransform(depth, (d) => Math.round((0.55 + d * 0.45) * 1000) / 1000);
  const rotate = (i % 2 ? 1 : -1) * (8 + (i % 3) * 5);

  return (
    <motion.div className="absolute w-[clamp(70px,8vw,130px)] -translate-x-1/2 -translate-y-1/2" style={{ left, top, scale, opacity, rotate }}>
      <div className="float-idle" style={{ animationDelay: `${-i * 0.9}s` }}>
        <ShowCard item={item} sizes="130px" showLabel={false} />
      </div>
    </motion.div>
  );
}
