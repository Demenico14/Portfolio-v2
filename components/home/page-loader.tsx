"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { markIntroDone } from "@/lib/intro";

const SEEN_KEY = "mdl-intro-seen";
const MIN_MS = 1300;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Opening screen: the MDL tile with a percentage counting up beneath it.
 * The count follows the images actually loading, never finishes before the page has loaded,
 * and shows once per browser session. Rendered on the server so the page never flashes first.
 */
export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [skipped, setSkipped] = useState(false);
  const [pct, setPct] = useState(0);
  const shown = useRef(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) {
      setSkipped(true);
      setVisible(false);
      markIntroDone();
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    let raf = 0;

    const tick = () => {
      // Only images the browser fetches up front; lazy ones further down load as you scroll.
      const imgs = Array.from(document.images).filter((i) => i.loading !== "lazy");
      const ready = imgs.length ? imgs.filter((i) => i.complete).length / imgs.length : 1;
      const time = Math.min(1, (performance.now() - start) / (reduce ? 400 : MIN_MS));
      // Never run ahead of the real load or the minimum time; hold at 99 until both are done.
      const target = loaded && time >= 1 ? 100 : Math.min(99, Math.min(ready, time) * 100);
      // Only ever count up.
      if (target > shown.current) shown.current += (target - shown.current) * (reduce ? 1 : 0.12);
      if (target - shown.current < 0.5) shown.current = Math.max(shown.current, target);
      setPct(Math.floor(shown.current));
      if (shown.current >= 100) {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        setTimeout(() => {
          setVisible(false);
          // Start the hero as the loader begins to fade, so the two overlap.
          setTimeout(markIntroDone, reduce ? 0 : 200);
        }, reduce ? 0 : 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Safety net: never keep someone waiting on a slow image.
    const bail = setTimeout(() => {
      loaded = true;
    }, 6000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(bail);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = visible ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  if (skipped) return null;

  return (
    <>
      {/* Without JavaScript, skip straight to the page */}
      <noscript>
        <style>{`#mdl-loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence onExitComplete={markIntroDone}>
        {visible && (
          <motion.div
            id="mdl-loader"
            key="loader"
            role="progressbar"
            aria-label="Loading"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="fixed inset-0 z-[100] grid place-items-center bg-canvas"
            exit={{ opacity: 0, transition: { duration: 0.6, ease, delay: 0.15 } }}
          >
            <div className="flex flex-col items-center">
              <motion.div
                className="grid size-[72px] place-items-center rounded-[20px] bg-ink shadow-[0_20px_40px_-18px_rgb(11_17_32/0.6)] sm:size-[88px] sm:rounded-[24px]"
                initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.35, opacity: 0, rotate: 6, transition: { duration: 0.55, ease } }}
                transition={{ duration: 0.7, ease }}
              >
                <span className="font-serif text-[1.05rem] font-bold tracking-[0.04em] text-white sm:text-[1.25rem]">MDL</span>
              </motion.div>
              <motion.p
                aria-hidden="true"
                className="mt-6 h-6 font-medium tabular-nums text-ink/80"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {pct}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
