"use client";

import { motion, type Variants } from "motion/react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MessageCircle } from "lucide-react";
import {
  RATTLE_ROAD_FEEDBACK_EMAIL_URL,
  RATTLE_ROAD_FEEDBACK_WHATSAPP_URL,
  RATTLE_ROAD_PLAY_URL,
  RATTLE_ROAD_TESTING_URL,
} from "@/lib/rattleroad";

const ORANGE = "#F97316";
const NAVY = "#0D1B2A";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// Rattle Road runs an OPEN testing track on Google Play: anyone can join from the opt-in page,
// no tester list needed.
const steps = [
  {
    title: "Join early access",
    desc: "Open the early access page on Google Play, signed in with the Google account on your Android phone, and tap \"Become a tester\".",
    links: [{ label: "Join on Google Play", href: RATTLE_ROAD_TESTING_URL, icon: <ExternalLink className="size-4" /> }],
  },
  {
    title: "Install the game",
    desc: "Install Rattle Road from its Google Play page. If it doesn't show up straight away, give it a few minutes after joining.",
    links: [{ label: "Open on Google Play", href: RATTLE_ROAD_PLAY_URL, icon: <ExternalLink className="size-4" /> }],
  },
  {
    title: "Tell us what you think",
    desc: "Found a bug, a hill that's too hard, or something you love? Send it our way, with a screenshot if you can.",
    links: [
      { label: "WhatsApp us", href: RATTLE_ROAD_FEEDBACK_WHATSAPP_URL, icon: <MessageCircle className="size-4" /> },
      { label: "Email us", href: RATTLE_ROAD_FEEDBACK_EMAIL_URL, icon: <Mail className="size-4" /> },
    ],
  },
];

export default function RattleRoadEarlyAccess({
  standalone = false,
}: {
  /** On the dedicated /rattleroad/early-access page the heading is the page's h1. */
  standalone?: boolean;
}) {
  const Heading = standalone ? motion.h1 : motion.h2;
  return (
    <section
      id="early-access"
      className={`scroll-mt-24 ${standalone ? "pt-32 pb-24 md:pt-40 md:pb-32" : "py-24 md:py-32 border-t border-border bg-card"}`}
    >
      {/* Old shared links pointed at /rattleroad#testers */}
      {!standalone && <span id="testers" aria-hidden="true" />}
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={standalone ? "visible" : undefined}
          whileInView={standalone ? undefined : "visible"}
          viewport={{ once: true, amount: 0.1 }}
          className="mb-14 text-center"
        >
          <motion.p variants={fadeUp} className="text-xs font-sans font-semibold uppercase tracking-widest" style={{ color: "#C2410C" }}>
            Early access · Open to everyone
          </motion.p>
          <Heading
            variants={fadeUp}
            className={`mt-3 font-serif font-bold text-balance text-foreground ${standalone ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}`}
          >
            Hi all! Want to play Rattle Road first?
          </Heading>
          <motion.p variants={fadeUp} className="mt-4 mx-auto max-w-xl text-base text-foreground/65 leading-relaxed font-sans">
            Rattle Road is in early access on Google Play. Anyone with an Android phone can join, play it before launch
            and help shape the game. It&apos;s free, with no ads.
          </motion.p>
        </motion.div>

        <motion.ol
          variants={stagger}
          initial="hidden"
          animate={standalone ? "visible" : undefined}
          whileInView={standalone ? undefined : "visible"}
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto"
        >
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={fadeUp}
              className={`rounded-2xl border border-border p-6 flex flex-col gap-3 ${standalone ? "bg-card" : "bg-background"}`}
            >
              <span
                className="flex size-10 items-center justify-center rounded-xl font-serif text-lg font-bold"
                style={{ background: ORANGE, color: NAVY }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="font-serif text-base font-bold text-foreground">{step.title}</h3>
              <p className="text-sm text-foreground/65 leading-relaxed font-sans">{step.desc}</p>
              <div className="mt-auto pt-2 flex flex-wrap gap-2">
                {step.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                  >
                    {l.icon}
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.li>
          ))}
        </motion.ol>

        {!standalone && (
          <p className="mt-10 text-center text-sm font-sans">
            <Link
              href="/rattleroad/early-access"
              className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
              style={{ color: "#C2410C" }}
            >
              Early access details and FAQ
              <ArrowRight className="size-3.5" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
