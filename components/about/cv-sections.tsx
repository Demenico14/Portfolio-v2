"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { AWARD, CERTIFICATIONS, EDUCATION, EXPERIENCE, PROJECTS, SKILLS } from "@/lib/cv";

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHead({ label, title }: { label: string; title: React.ReactNode }) {
  return (
    <div className="relative mb-12 sm:mb-16">
      <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] text-char sm:absolute sm:left-0 sm:top-2 sm:text-sm">{label}</p>
      <h2 className="font-display mt-4 text-[clamp(3rem,8.4vw,7rem)] uppercase leading-[0.86] text-char sm:mt-0 sm:pl-[22%]">{title}</h2>
    </div>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 0.9, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} aria-hidden="true">
      {n}
    </span>
  );
}

/** The symposium win, on a tangerine slab with the selection funnel counting down. */
export function Award() {
  return (
    <section className="bg-cream px-3 py-10">
      <motion.div {...rise} className="relative overflow-hidden rounded-[28px] bg-tangerine px-6 py-14 text-cream sm:px-12 sm:py-20">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.08em] sm:text-sm">
          Honours &amp; awards · {AWARD.date}
        </p>
        <h2 className="font-display mt-6 max-w-5xl text-[clamp(2.8rem,7.6vw,6.6rem)] uppercase leading-[0.86]">{AWARD.title}</h2>
        <p className="font-display mt-3 text-[clamp(1.4rem,3vw,2.4rem)] uppercase leading-none text-char">{AWARD.event}</p>
        <p className="font-body mt-8 max-w-2xl text-lg leading-relaxed">{AWARD.body}</p>
        <p className="font-body mt-2 text-sm text-cream/80">{AWARD.host}</p>

        <ol className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AWARD.funnel.map((f, i) => (
            <motion.li
              key={f.label}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: [-2, 1.5, -1, 2][i] }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 * i }}
              className={`rounded-2xl px-5 py-6 ${i === AWARD.funnel.length - 1 ? "bg-char text-white" : "bg-cream text-tangerine"}`}
            >
              <span className="sr-only">{f.value} </span>
              <span className="font-display block text-[clamp(2.6rem,5vw,4.2rem)] leading-none">
                <Count to={f.value} />
              </span>
              <span className={`font-body mt-2 block text-sm ${i === AWARD.funnel.length - 1 ? "text-white/80" : "text-char/70"}`}>{f.label}</span>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="bg-cream px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead label="Professional experience" title={<>Where I&apos;ve<br />worked</>} />
      {EXPERIENCE.map((job) => (
        <motion.article key={job.company} {...rise} className="mb-20 grid gap-8 border-t-2 border-char pt-8 last:mb-0 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="font-display text-[clamp(2rem,4vw,3.4rem)] uppercase leading-[0.9] text-tangerine">{job.company}</h3>
            <p className="font-body mt-3 text-lg font-medium text-char">{job.role}</p>
            <p className="font-body mt-1 text-sm text-char/65">{job.period}</p>
          </div>
          <div className="md:col-span-7">
            <p className="font-body text-lg leading-relaxed text-char">{job.summary}</p>
            <ul className="mt-6 space-y-4">
              {job.points.map((p, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="font-body flex gap-4 text-[1rem] leading-relaxed text-char/80"
                >
                  <span className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-full bg-tangerine" aria-hidden="true" />
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </section>
  );
}

export function Skills() {
  return (
    <section className="bg-blush px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead label="Skills" title={<>The<br />toolbox</>} />
      <div className="space-y-10">
        {SKILLS.map((g) => (
          <div key={g.group} className="grid gap-4 md:grid-cols-12">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] uppercase leading-none text-tangerine md:col-span-3">{g.group}</h3>
            <ul className="flex flex-wrap gap-2 md:col-span-9">
              {g.items.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ scale: 0, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: [-3, 2, -1, 3, -2][i % 5] }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ type: "spring", stiffness: 420, damping: 15, delay: i * 0.04 }}
                  className={`font-body rounded-full px-4 py-2 text-sm font-medium sm:text-base ${i % 4 === 0 ? "bg-char text-white" : "bg-cream text-char"}`}
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Row({ title, place, date }: { title: string; place: string; date: string }) {
  return (
    <motion.li {...rise} className="group grid gap-1 border-t-2 border-char/15 py-5 transition-colors hover:border-tangerine sm:grid-cols-12 sm:items-baseline">
      <span className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] uppercase leading-[0.95] text-char transition-colors group-hover:text-tangerine sm:col-span-6">
        {title}
      </span>
      <span className="font-body text-char/70 sm:col-span-4">{place}</span>
      <span className="font-body text-sm text-char/60 sm:col-span-2 sm:text-right">{date}</span>
    </motion.li>
  );
}

export function Education() {
  return (
    <section className="bg-cream px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead label="Education & certifications" title={<>Hit the<br />books</>} />
      <ul>
        {EDUCATION.map((e) => (
          <Row key={e.title} {...e} />
        ))}
      </ul>
      <h3 className="font-body mt-16 text-xs font-semibold uppercase tracking-[0.08em] text-char sm:text-sm">Certifications</h3>
      <ul className="mt-4">
        {CERTIFICATIONS.map((c) => (
          <Row key={c.title} {...c} />
        ))}
      </ul>
    </section>
  );
}

const CARD_TONES = [
  { card: "bg-tangerine text-cream", arrow: "bg-char text-white" },
  { card: "bg-blush text-char", arrow: "bg-tangerine text-white" },
  { card: "bg-char text-white", arrow: "bg-tangerine text-white" },
];

export function Projects() {
  return (
    <section className="bg-cream px-3 pb-28 sm:pb-40">
      <div className="px-1 sm:px-3">
        <SectionHead label="Key projects" title={<>Things I&apos;ve<br />built</>} />
      </div>
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((p, i) => {
          const external = p.href.startsWith("http");
          const Tag = external ? "a" : Link;
          return (
            <motion.li key={p.name} {...rise} transition={{ ...rise.transition, delay: i * 0.1 }}>
              <Tag
                href={p.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group flex h-full flex-col rounded-[28px] p-7 sm:p-10 ${CARD_TONES[i % CARD_TONES.length].card}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[clamp(2.6rem,5.6vw,4.8rem)] uppercase leading-[0.86]">{p.name}</h3>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${CARD_TONES[i % CARD_TONES.length].arrow}`}>
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="font-body mt-3 text-xs font-semibold uppercase tracking-[0.08em] opacity-80">{p.tag}</p>
                <p className="font-body mt-10 max-w-xl text-lg leading-relaxed">{p.body}</p>
              </Tag>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
