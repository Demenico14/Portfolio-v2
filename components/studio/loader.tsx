"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { markIntroDone } from "@/lib/intro";

const SEEN_KEY = "mdl-intro-seen";
const MIN_MS = 850; // long enough for the letters to land
const MAX_MS = 5000; // never hold the page longer than this

// One fat brush stroke that crosses the screen corner to corner.
const SWEEP = "M1500 0C687 32 767 1069 0 1093";

/**
 * Full-screen intro: the MDL letters drop in and bounce on a blush screen,
 * then a fat tangerine stroke sweeps across, covers everything, and pulls
 * away to reveal the page. Plays once per browser session.
 */
export default function StudioLoader() {
  // logo → cover (stroke draws on) → reveal (stroke draws off) → gone
  const [phase, setPhase] = useState<"logo" | "cover" | "reveal" | "gone">("logo");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setPhase("gone");
      markIntroDone();
      return;
    }

    const html = document.documentElement;
    html.style.overflow = "hidden";
    let alive = true;
    const loaded = new Promise<void>((r) =>
      document.readyState === "complete" ? r() : window.addEventListener("load", () => r(), { once: true })
    );
    const min = new Promise((r) => setTimeout(r, MIN_MS));
    const cap = new Promise((r) => setTimeout(r, MAX_MS));
    Promise.race([Promise.all([loaded, min]), cap]).then(() => alive && setPhase("cover"));

    return () => {
      alive = false;
      html.style.overflow = "";
    };
  }, []);

  // Safety net: if the sweep's completion callback never fires (e.g. animations paused), clear anyway.
  useEffect(() => {
    if (phase !== "cover" && phase !== "reveal") return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      document.documentElement.style.overflow = "";
      setPhase("gone");
      markIntroDone();
    }, 1600);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "gone") return null;

  const finish = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    document.documentElement.style.overflow = "";
    setPhase("gone");
    markIntroDone();
  };

  return (
    <div
      id="mdl-loader"
      role="progressbar"
      aria-label="Loading Modern Digital Labs"
      className={`fixed inset-0 z-[100] ${phase === "reveal" ? "pointer-events-none" : "bg-blush"}`}
    >
      <noscript>
        <style>{`#mdl-loader{display:none}`}</style>
      </noscript>

      {phase === "logo" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
          <div className="flex font-display text-[clamp(6rem,24vw,16rem)] leading-none text-tangerine" aria-hidden="true">
            {"MDL".split("").map((ch, i) => (
              <motion.span
                key={ch}
                initial={{ y: "-120vh", rotate: i === 1 ? 8 : -8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 15, mass: 0.7, delay: 0.04 + i * 0.07 }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.span
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: -4 }}
            transition={{ type: "spring", stiffness: 480, damping: 16, delay: 0.35 }}
            className="font-body rounded-full bg-char px-5 py-2 text-sm font-medium text-white"
          >
            Warming up the servers
          </motion.span>
        </div>
      )}

      {phase !== "logo" && (
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1500 1093"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d={SWEEP}
            stroke="var(--tangerine)"
            strokeWidth={1250}
            strokeLinecap="round"
            initial={{ pathLength: 0, pathOffset: 0 }}
            animate={phase === "cover" ? { pathLength: 1, pathOffset: 0 } : { pathLength: 0, pathOffset: 1 }}
            transition={{ duration: phase === "cover" ? 0.5 : 0.6, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => (phase === "cover" ? setPhase("reveal") : finish())}
          />
        </svg>
      )}
    </div>
  );
}
