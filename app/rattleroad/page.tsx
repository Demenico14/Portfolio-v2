"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mountain, PawPrint, Truck, Wrench, Trophy, CloudRain, Bird, ShieldCheck, MessageCircle, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RattleRoadHeader } from "@/components/rattleroad-header";
import RattleRoadFooter from "@/components/rattleroad-footer";
import {
  RATTLE_ROAD_PLAY_LIVE,
  RATTLE_ROAD_PLAY_URL,
  RATTLE_ROAD_TESTING_URL,
  RATTLE_ROAD_TESTER_EMAIL_URL,
  RATTLE_ROAD_TESTER_WHATSAPP_URL,
} from "@/lib/rattleroad";

// ─── Motion helpers ───────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const ORANGE = "#F97316";
const NAVY = "#0D1B2A";

// ─── Data ─────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: <Mountain className="size-5" />,
    title: "Eight places to drive",
    desc: "Rural Roads, Harare City, Matobo Hills and the Eastern Highlands, then Hwange, Kariba, Victoria Falls and Great Zimbabwe as you drive further.",
  },
  {
    icon: <PawPrint className="size-5" />,
    title: "Things in your way",
    desc: "Cows and goats on the road, elephants that won't move, charging warthogs, hippos and crocodiles at the lake crossings, potholes and rolling boulders.",
  },
  {
    icon: <Truck className="size-5" />,
    title: "Six vehicles",
    desc: "The Rank Runner minibus, a Hatchback, an Old Pickup, the Bundu Basher 4x4, a Farm Tractor and a Scotch Cart. Each one drives differently.",
  },
  {
    icon: <Wrench className="size-5" />,
    title: "Upgrade and style",
    desc: "Spend Baobab coins on engine, suspension, tyres and fuel. Then add paint jobs, roof racks, light bars, hats and outfits for six drivers.",
  },
  {
    icon: <Trophy className="size-5" />,
    title: "Missions, tricks and dailies",
    desc: "Deliver passengers and cargo in story missions, earn extra for flips and big air, take on the daily challenge and race your own ghost.",
  },
  {
    icon: <CloudRain className="size-5" />,
    title: "Day, night and rainy season",
    desc: "Drive by day or by headlight, through load-shedding blackouts and rainy-season mud.",
  },
];

const screenshots = [
  { src: "/rattleroad/01_title.jpg", alt: "Rattle Road title screen" },
  { src: "/rattleroad/02_victoria_falls.jpg", alt: "Racing past Victoria Falls under a rainbow" },
  { src: "/rattleroad/03_great_zimbabwe.jpg", alt: "Driving through the ruins at Great Zimbabwe" },
  { src: "/rattleroad/04_hwange_elephants.jpg", alt: "Elephants blocking the road in Hwange" },
  { src: "/rattleroad/05_kariba.jpg", alt: "Crossing the lake at Kariba" },
  { src: "/rattleroad/06_harare_at_night.jpg", alt: "Driving through Harare at night by headlight" },
  { src: "/rattleroad/07_garage_style.jpg", alt: "Styling a vehicle and driver in the garage" },
  { src: "/rattleroad/08_crash.jpg", alt: "A vehicle flipping over on a steep hill" },
];

const promises = [
  "Free to play, with no ads",
  "No accounts and no personal data collected",
  "No internet needed: plays fully offline",
  "Progress saved only on your phone",
];

const testerSteps = [
  {
    title: "Ask to join",
    desc: "Send us the Gmail address you use on Google Play and we'll add you to the tester list.",
    links: [
      { label: "WhatsApp us", href: RATTLE_ROAD_TESTER_WHATSAPP_URL, icon: <MessageCircle className="size-4" /> },
      { label: "Email us", href: RATTLE_ROAD_TESTER_EMAIL_URL, icon: <Mail className="size-4" /> },
    ],
  },
  {
    title: "Opt in on the web",
    desc: "Once you're on the list, open the testing page signed in with that same Google account and tap \"Become a tester\".",
    links: [{ label: "Opt in on Google Play", href: RATTLE_ROAD_TESTING_URL, icon: <ExternalLink className="size-4" /> }],
  },
  {
    title: "Install from Google Play",
    desc: "Install Rattle Road from its Google Play page on your Android phone, then play and tell us what you think.",
    links: [{ label: "Open on Google Play", href: RATTLE_ROAD_PLAY_URL, icon: <ExternalLink className="size-4" /> }],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function PlayButton() {
  const className = "h-12 rounded-full pl-6 pr-5 text-base font-semibold";
  if (RATTLE_ROAD_PLAY_LIVE) {
    return (
      <Button size="lg" className={className} style={{ background: ORANGE, color: NAVY }} asChild>
        <a href={RATTLE_ROAD_PLAY_URL} target="_blank" rel="noopener noreferrer">
          Get it on Google Play
          <ArrowRight className="ml-2 size-4" />
        </a>
      </Button>
    );
  }
  // Until the public listing is live, point people at the tester sign-up section instead.
  return (
    <Button size="lg" className={className} style={{ background: ORANGE, color: NAVY }} asChild>
      <a href="#testers">
        Become an early tester
        <ArrowRight className="ml-2 size-4" />
      </a>
    </Button>
  );
}

function ScreenFrame({ src, alt, priority = false, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <div
      className="relative rounded-[1.6rem] p-2 sm:p-2.5"
      style={{
        background: "#18181b",
        boxShadow: "0 0 0 1.5px #3f3f46, 0 0 0 3px #27272a, 0 28px 70px rgba(0,0,0,0.35)",
      }}
    >
      <div className="relative overflow-hidden rounded-[1.1rem]" style={{ aspectRatio: "16/9" }}>
        <Image src={src} alt={alt} fill priority={priority} className="object-cover" sizes={sizes} />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex size-10 items-center justify-center rounded-xl" style={{ background: ORANGE, color: NAVY }}>
        {icon}
      </div>
      <h3 className="font-serif text-base font-bold text-foreground">{title}</h3>
      <p className="text-sm text-foreground/65 leading-relaxed font-sans">{desc}</p>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RattleRoadPage() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <RattleRoadHeader />

      {/* ══════════ HERO ══════════ */}
      <section className="relative mx-auto max-w-7xl px-6 lg:px-12 pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col items-start">
            {/* Plain h1 (not animated) so it is in the server-rendered HTML and paints immediately for LCP */}
            <h1 className="w-full max-w-md">
              <span className="sr-only">Rattle Road: Hill Racing</span>
              <Image
                src="/rattleroad/title-logo.png"
                alt=""
                width={800}
                height={261}
                priority
                className="h-auto w-full"
                sizes="(max-width: 640px) 90vw, 448px"
              />
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-base sm:text-lg text-foreground/65 leading-relaxed font-sans text-pretty"
            >
              A cartoon physics hill-driving game across Zimbabwe. Hold the gas, lean back on the climbs, lean forward on
              the drops, and keep your wheels under you for as long as your fuel lasts.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <PlayButton />
              <Button
                size="lg"
                variant="ghost"
                className="h-12 rounded-full px-6 text-base border border-border hover:bg-muted"
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore the game
              </Button>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-6 text-xs font-sans uppercase tracking-widest text-foreground/55">
              Free · No ads · Plays offline · Android
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div
                className="w-[90%] h-[80%] rounded-full blur-[80px]"
                style={{ background: "radial-gradient(ellipse, #F9731645 0%, #F9731610 55%, transparent 75%)" }}
              />
            </div>
            <motion.div
              animate={prefersReduced ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <ScreenFrame
                src="/rattleroad/04_hwange_elephants.jpg"
                alt="Rattle Road gameplay: elephants on the road in Hwange"
                priority
                sizes="(max-width: 1024px) 90vw, 560px"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section id="features" className="py-24 md:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mb-16 text-center"
          >
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-balance text-foreground">
              Bumpy roads, big hills, one fuel tank
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 mx-auto max-w-lg text-base text-foreground/65 leading-relaxed font-sans">
              Every stage has its own ground, hills and surprises. Drive further to unlock the next one.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ SCREENSHOTS ══════════ */}
      <section id="screenshots" className="py-24 md:py-32 border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mb-16 text-center"
          >
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-balance text-foreground">
              See it in action
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.02 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"
          >
            {screenshots.map((s) => (
              <motion.div key={s.src} variants={fadeUp}>
                <ScreenFrame src={s.src} alt={s.alt} sizes="(max-width: 768px) 90vw, 500px" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ BIRDS + PROMISES ══════════ */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
              <motion.div
                variants={fadeUp}
                className="flex size-10 items-center justify-center rounded-xl"
                style={{ background: ORANGE, color: NAVY }}
              >
                <Bird className="size-5" />
              </motion.div>
              <motion.h2 variants={fadeUp} className="mt-5 font-serif text-3xl md:text-4xl font-bold text-balance text-foreground">
                Find the soapstone birds
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-5 text-base text-foreground/65 leading-relaxed font-sans max-w-lg">
                Eight soapstone birds are hidden at Great Zimbabwe. Find them all to unlock Bird Gold paint.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="rounded-3xl p-8 md:p-10 flex flex-col gap-6"
              style={{ background: NAVY }}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-6" style={{ color: ORANGE }} />
                <h3 className="font-serif text-2xl font-bold text-white leading-snug">Just the game</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {promises.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-sans text-white/75 leading-relaxed">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: ORANGE }} aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link href="/rattleroad/privacy" className="text-sm font-sans text-white/60 underline underline-offset-2 hover:text-white w-fit">
                Read the privacy policy
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ EARLY TESTERS ══════════ */}
      <section id="testers" className="scroll-mt-24 py-24 md:py-32 border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mb-14 text-center"
          >
            <motion.p variants={fadeUp} className="text-xs font-sans font-semibold uppercase tracking-widest" style={{ color: "#C2410C" }}>
              Early access
            </motion.p>
            <motion.h2 variants={fadeUp} className="mt-3 font-serif text-3xl md:text-4xl font-bold text-balance text-foreground">
              Hi all! Want to play it first?
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 mx-auto max-w-xl text-base text-foreground/65 leading-relaxed font-sans">
              Rattle Road is in testing on Google Play. If you'd like to become a tester and help shape the game before
              launch, here's how to get in.
            </motion.p>
          </motion.div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto"
          >
            {testerSteps.map((step, i) => (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className="rounded-2xl border border-border bg-background p-6 flex flex-col gap-3"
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

          <p className="mt-10 text-center text-sm text-foreground/60 font-sans">
            Testing links: <a href={RATTLE_ROAD_TESTING_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">{RATTLE_ROAD_TESTING_URL}</a>
          </p>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-24 md:py-32 border-t border-border" style={{ background: NAVY }}>
        <div className="mx-auto max-w-2xl px-6 text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.div variants={fadeUp} className="mx-auto relative size-20 overflow-hidden rounded-2xl shadow-xl">
              <Image src="/rattleroad/icon.png" alt="Rattle Road app icon" fill sizes="80px" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-8 font-serif text-3xl md:text-4xl font-bold text-white text-balance">
              Hold the gas. Keep it rattling.
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-base text-white/65 leading-relaxed font-sans">
              Rattle Road: Hill Racing is a free game for Android by Modern Digital Labs.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <PlayButton />
              <Button
                size="lg"
                variant="ghost"
                className="h-12 rounded-full px-6 text-base text-white/70 border border-white/15 hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/#projects">Back to Work</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <RattleRoadFooter />
    </div>
  );
}
